"""
    채점 데이터를 생성합니다.
"""""
from pathlib import Path
import os
from tempfile import NamedTemporaryFile

from problem_generator.code_runner import run_python_code_by_string
from time import perf_counter
import logging
from config.env_config import is_dev
import uuid
import zipfile
import shutil

logger = logging.getLogger(__name__)

WORK_DIR = Path(__file__).parent if is_dev() else Path("/work")
ARCHIVE_DIR = WORK_DIR / "problem_archive"

CATEGORIES = [
    "boundary_min",
    "boundary_max",
    "random_small",
    "random_large",
    "adversarial"
]

SEEDS = [50, 60, 70, 80, 500, 700, 1500, 9000]



def generate_grading_data(example_code: str, grading_code: str, solution_code: str):
    """
        예제 데이터를 생성합니다.
    """
    # 입력 데이터 생성

    task_id = str(uuid.uuid4())
    work_dir = ARCHIVE_DIR / task_id

    work_dir.mkdir(parents=True, exist_ok=False)

    logger.info("채점 데이터 생성 시작: %s", task_id)

    try:
        # 정답 코드 문법 검사
        compile(solution_code, "<solution>", "exec")

        # 예제 데이터 생성
        in_ex, out_ex = _generate_example_data(
            example_code,
            solution_code
        )

        # 채점 입력 데이터 생성
        paths = generate_input_data(work_dir, grading_code)

        # 채점 정답 데이터 생성
        generate_output_data(work_dir, solution_code, paths)

        # 압축
        zip_path = compress_grading_data(
            work_dir,
            task_id,
            paths
        )

        logger.info("채점 데이터 생성 완료: %s", task_id)

        return {
            "task_id": task_id,
            "zip_path": str(zip_path),
            "case_count": len(paths),
            "examples": [
                {
                    "example_input": in_ex,
                    "example_output": out_ex
                }
            ]
        }

    except Exception:
        logger.exception("채점 데이터 생성 실패: %s", task_id)

        try:
            shutil.rmtree(work_dir)
        except OSError:
            logger.exception("작업 디렉토리 삭제 실패: %s", work_dir)

        raise


def compress_grading_data(
    work_dir: Path,
    task_id: str,
    input_paths: list[Path]
) -> Path:

    zip_path = work_dir / f"{task_id}.zip"

    files = []

    for idx, input_path in enumerate(input_paths, start=1):
        output_path = work_dir / f"output{idx}.txt"

        if not output_path.is_file():
            raise FileNotFoundError(output_path)

        files.extend([input_path, output_path])

    with zipfile.ZipFile(
        zip_path,
        mode="x",
        compression=zipfile.ZIP_DEFLATED
    ) as zip_file:

        for file in files:
            zip_file.write(file, arcname=file.name)

    # 압축 파일 무결성 검사
    with zipfile.ZipFile(zip_path, "r") as zip_file:
        corrupted = zip_file.testzip()

        if corrupted is not None:
            raise RuntimeError(f"압축 파일 손상: {corrupted}")

    # 정상적으로 압축된 경우에만 원본 삭제
    for file in files:
        file.unlink()

    return zip_path


def _generate_example_data(generator_code: str, solution_code):
    """
        단 하나의 예제 데이터를 생성합니다.
    """

    # 예시 입력 데이터 생성
    example_input = run_code(generator_code, 500, 0)

    # 임시 파일 열어서 예제 입력 파일 생성 및 바로 실행
    with NamedTemporaryFile("w+", encoding="utf-8", delete_on_close=False) as tmp:
        tmp.write(example_input)
        tmp.close() # 이걸 닫아야 실행 가능
        example_output = run_python_code_by_string(solution_code, input_path=tmp.name)

    return example_input, example_output



def run_code(code: str, seed: int, case_index: int, category: str | None = None):
    namespace = {}

    exec(code, namespace)

    generate = namespace["generate"]

    if category is None:
        return generate(seed, case_index)
    return generate(category, seed, case_index)


def generate_input_data(path: Path, code: str) -> list[Path]:
    logger.debug("채점 입력 데이터 생성 중...")

    # 신뢰할 수 있는 코드의 로컬 실험 또는 격리 환경에서 실행
    namespace = {}
    exec(code, namespace)

    generate = namespace["generate"]

    input_paths = []

    for category in CATEGORIES:
        for case_index, seed in enumerate(SEEDS):
            data = generate(category, seed, case_index)

            if not isinstance(data, str):
                raise TypeError("입력 데이터가 문자열이 아닙니다.")

            file_index = len(input_paths) + 1
            file_path = path / f"input{file_index}.txt"

            file_path.write_text(
                data,
                encoding="utf-8",
                newline="\n"
            )

            input_paths.append(file_path)

    logger.debug(f"채점 입력 데이터 {len(input_paths)}개 생성 완료")

    return input_paths

def generate_output_data(path: Path, solution_code: str, input_paths: list[Path]):
    logger.debug("정답 데이터 생성 중...")

    compile(solution_code, "<solution>", "exec")

    total_start = perf_counter()

    for idx, input_path in enumerate(input_paths, start=1):
        start = perf_counter()

        output_path = path / f"output{idx}.txt"

        logger.debug(
            f"[{idx}/{len(input_paths)}] {input_path.name} 실행 중..."
        )

        run_python_code_by_string(
            solution_code,
            input_path=str(input_path),
            output_path=str(output_path)
        )

        elapsed = perf_counter() - start

        logger.debug(f"완료 ({elapsed:.3f}초)")

    logger.debug(f"전체 소요 시간: {perf_counter() - total_start:.3f}초")

if __name__ == "__main__":
    generator_code = """
    import random\nfrom typing import List\n\ndef _popcount(x: int) -> int:\n    return bin(x).count(\'1\')\n\ndef _generate_numbers(rnd: random.Random, count: int, max_val: int) -> List[int]:\n    return [rnd.randint(0, max_val) for _ in range(count)]\n\ndef _format(N: int, arr: List[int]) -> str:\n    return f"{N}\\n" + " ".join(map(str, arr)) + "\\n"\n\n# ------------------- category implementations -------------------\n\ndef _boundary_min(rnd: random.Random) -> str:\n    # Minimum N = 1, smallest value = 0\n    N = 1\n    arr = [0]\n    return _format(N, arr)\n\ndef _boundary_max(rnd: random.Random) -> str:\n    # Maximum N = 200000, values up to 1_000_000_000 (all bits set possible)\n    N = 200000\n    max_val = 1_000_000_000\n    arr = _generate_numbers(rnd, N, max_val)\n    return _format(N, arr)\n\ndef _random_small(rnd: random.Random) -> str:\n    N = rnd.randint(1, 20)\n    arr = _generate_numbers(rnd, N, 1000)\n    return _format(N, arr)\n\ndef _random_large(rnd: random.Random) -> str:\n    N = rnd.randint(150000, 200000)\n    arr = _generate_numbers(rnd, N, 1_000_000_000)\n    return _format(N, arr)\n\n# ---------- adversarial strategies (3 variants) ----------\n\ndef _adv_strategy_popcount_misorder(rnd: random.Random) -> str:\n    # Create numbers where popcount order differs from numeric order,\n    # exposing algorithms that sort only by value.\n    # Example: 3 (popcount 2) and 4 (popcount 1)\n    arr = [3, 4]\n    # Fill the rest with random numbers that have the same popcount as 4\n    N_extra = rnd.randint(0, 10)\n    arr += [rnd.randint(0, 7) for _ in range(N_extra)]\n    N = len(arr)\n    return _format(N, arr)\n\ndef _adv_strategy_duplicate_popcounts(rnd: random.Random) -> str:\n    # Many numbers share the same popcount but are out of order numerically.\n    # This catches stable‑sort mistakes.\n    base = [7, 11, 13, 14]  # all have popcount 3, unsorted numerically\n    rnd.shuffle(base)\n    N = len(base)\n    return _format(N, base)\n\ndef _adv_strategy_max_popcount_overflow(rnd: random.Random) -> str:\n    # Use the maximum possible popcount within the limit (popcount of 1_000_000_000)\n    # to check handling of large popcounts.\n    val = 1_000_000_000  # binary has 13 ones\n    arr = [val] * rnd.randint(1, 5)\n    N = len(arr)\n    return _format(N, arr)\n\ndef generate(category: str, seed: int, case_index: int) -> str:\n    rnd = random.Random(seed + case_index)\n    if category == \'boundary_min\':\n        return _boundary_min(rnd)\n    if category == \'boundary_max\':\n        return _boundary_max(rnd)\n    if category == \'random_small\':\n        return _random_small(rnd)\n    if category == \'random_large\':\n        return _random_large(rnd)\n    if category == \'adversarial\':\n        strategies = [\n            _adv_strategy_popcount_misorder,\n            _adv_strategy_duplicate_popcounts,\n            _adv_strategy_max_popcount_overflow,\n        ]\n        func = strategies[case_index % len(strategies)]\n        return func(rnd)\n    raise ValueError(f\'Unsupported category: {category}\')\n
        """.strip()
    from textwrap import dedent

    solution_code = dedent("""
        import sys

        input = sys.stdin.buffer.readline

        N = int(input())
        arr = list(map(int, input().split()))

        arr.sort(key=lambda x: (x.bit_count(), x))

        print(*arr)
    """).strip()
    task_id = str(uuid.uuid4())
    work_dir = ARCHIVE_DIR / task_id

    work_dir.mkdir(parents=True, exist_ok=False)

    input_paths = generate_input_data(work_dir, generator_code)

    generate_output_data(work_dir, solution_code, input_paths)
    logger.debug("압축중...")
    a = compress_grading_data(work_dir, task_id, input_paths)
    print(a)
    logger.debug("압축 완료")