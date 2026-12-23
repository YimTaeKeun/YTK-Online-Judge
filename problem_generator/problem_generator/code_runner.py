from tempfile import NamedTemporaryFile
from pathlib import Path
import subprocess
import sys


def run_python_code_by_string(code: str, input_path: str = None, output_path: str = None, argv: list = None):
    if input_path and argv:
        print("입력 값 오류")
        return None
    # 코드를 임시 파이썬 파일로 저장
    with NamedTemporaryFile(mode="w", suffix=".py", delete=False, encoding="utf-8") as tmp:
        tmp.write(code)
        tmp_path = tmp.name

    try:
        stdin_data = None
        if input_path is not None:
            stdin_data = Path(input_path).read_text(encoding="utf-8")
        # 생성기 실행
        args = [sys.executable, tmp_path]
        if argv: args.extend(argv)

        try:
            result = subprocess.run(
                args,
                capture_output=True,
                text=True,
                check=True,
                input=stdin_data,
                timeout=30 # 타임 아웃을 걸어 무한루프 방지
            )
        except subprocess.CalledProcessError as e:
            print("오류")
            print(e.stdout)
            return e
        if output_path is not None:
            Path(output_path).write_text(result.stdout, encoding="utf-8")
        return result.stdout

    finally:
        # 임시 파일 정리
        Path(tmp_path).unlink(missing_ok=True)