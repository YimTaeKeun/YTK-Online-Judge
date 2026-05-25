import os
import tempfile
import zipfile
from pathlib import Path

import docker
from docker.errors import DockerException, ImageNotFound, ContainerError
import logging

logger = logging.getLogger(__name__)

HOST_DIR = os.getenv("HOST_GRADING_DIR", str(Path(__file__).resolve().parent))



# 테스트케이스 1개당 허용 시간(초)
# CASE_TIMEOUT_SECONDS = 1.0
# Java 실행 메모리 제한
# MEMORY_LIMIT_MB = 256

def execute(grading_data_path: str, source_code: str, time_out_seconds: float, memory_limit_mb: int):
    try:
        # Docker 환경과 API 버전을 자동으로 맞춥니다.
        # 호스트 기준으로 생성이 됨
        client = docker.from_env(version="auto")

        # Docker 데몬 연결 확인
        client.ping()

        if not os.path.exists(HOST_DIR):
            logger.info(HOST_DIR + " 폴더 제작 중...")
            os.mkdir(HOST_DIR)
        # 임시 디렉토리에 Java 파일과 압축 해제 파일을 준비합니다.

        with tempfile.TemporaryDirectory(dir=HOST_DIR) as tmp_dir:
            tmp_path = Path(tmp_dir) # 호스트 경로 기준으로 임시 폴더 생성
            java_file = tmp_path / "Main.java" # 호스트 경로쪽 임시 폴더에 Main.java 작성
            logger.info(f"{tmp_path}에 코드 작성 중...")
            java_file.write_text(source_code, encoding="utf-8")

            # Python에서 zip 파일을 먼저 해제합니다.
            # zip_path = current_dir / "01.zip"
            zip_path = grading_data_path # 공유되고 있는 폴더, 도커 볼륨으로 해결
            extract_dir = tmp_path / "extracted"
            extract_dir.mkdir(parents=True, exist_ok=True)

            with zipfile.ZipFile(zip_path, "r") as zf:
                zf.extractall(extract_dir)

            # 압축 해제된 폴더 안의 모든 input/output 쌍을 순차 비교합니다.
            try:
                # print(current_dir)
                # 부가 컨테이너 실행
                output = client.containers.run(
                    "eclipse-temurin:17-jdk",
                    command=[
                        "sh",
                        "-c",
                        rf"""
                        set -eu
                        javac /work/Main.java

                        for input_file in /work/extracted/input*.txt; do
                            [ -e "$input_file" ] || continue

                            base="$(basename "$input_file")"
                            num="${{base#input}}"
                            num="${{num%.txt}}"
                            output_file="/work/extracted/output${{num}}.txt"

                            if [ ! -f "$output_file" ]; then
                                echo "WRONG"
                                echo "MISSING_OUTPUT:$output_file"
                                exit 0
                            fi

                            start_ns=$(date +%s%N)
                            tmp_out=$(mktemp)
                            tmp_err=$(mktemp)

                            if timeout {time_out_seconds}s java -Xmx{memory_limit_mb}m -cp /work Main < "$input_file" > "$tmp_out" 2> "$tmp_err"; then
                                status=0
                            else
                                status=$?
                            fi

                            end_ns=$(date +%s%N)
                            elapsed_ms=$(( (end_ns - start_ns) / 1000000 ))

                            if grep -q "OutOfMemoryError" "$tmp_err"; then
                                echo "MLE"
                                echo "FAILED_CASE:$base"
                                echo "TIME_MS:$elapsed_ms"
                                echo "LIMIT_MB:{memory_limit_mb}"
                                rm -f "$tmp_out" "$tmp_err"
                                exit 0
                            fi

                            if [ "$status" -eq 137 ] || [ "$status" -eq 139 ]; then
                                echo "MLE"
                                echo "FAILED_CASE:$base"
                                echo "TIME_MS:$elapsed_ms"
                                echo "LIMIT_MB:{memory_limit_mb}"
                                rm -f "$tmp_out" "$tmp_err"
                                exit 0
                            fi

                            if [ "$status" -eq 124 ]; then
                                echo "TLE"
                                echo "FAILED_CASE:$base"
                                echo "TIME_MS:$elapsed_ms"
                                echo "LIMIT_MS:{int(time_out_seconds * 1000)}"
                                rm -f "$tmp_out" "$tmp_err"
                                exit 0
                            fi

                            if [ "$status" -ne 0 ]; then
                                echo "RUNTIME_ERROR"
                                echo "FAILED_CASE:$base"
                                echo "TIME_MS:$elapsed_ms"
                                echo "STDERR<<EOF"
                                cat "$tmp_err"
                                echo "EOF"
                                rm -f "$tmp_out" "$tmp_err"
                                exit 0
                            fi

                            actual=$(tr -d '\r' < "$tmp_out" | sed 's/[[:space:]]*$//')
                            expected=$(tr -d '\r' < "$output_file" | sed 's/[[:space:]]*$//')
                            rm -f "$tmp_out" "$tmp_err"

                            if [ "$actual" != "$expected" ]; then
                                echo "WRONG"
                                echo "FAILED_CASE:$base"
                                echo "TIME_MS:$elapsed_ms"
                                echo "<EXPECTED>"
                                printf '%s\n' "$expected"
                                echo "<ACTUAL>"
                                printf '%s\n' "$actual"
                                exit 0
                            fi
                        done

                        echo "ALL_CORRECT"
                        """
                    ],
                    volumes={
                        # 호스트 경로와 /work 폴더와 결합
                        str(tmp_path): {"bind": "/work", "mode": "rw"},
                    },
                    working_dir="/work",
                    remove=True,
                )

                result = output.decode("utf-8").strip()
                logger.info("결과: " + result)
                return result

            except ContainerError as e:
                # 쉘이 exit 1로 끝나도, 여기서 틀렸다고 명시적으로 출력
                message = e.stderr.decode("utf-8", errors="replace").strip() if e.stderr else ""
                if message:
                    logger.info("WRONG")
                    logger.info(message)
                else:
                    logger.info("WRONG")
                return message

    except ImageNotFound:
        logger.error("오류: openjdk:17-jdk 이미지를 찾을 수 없습니다. Docker가 이미지를 가져오지 못했는지 확인하세요.")
    except DockerException as e:
        logger.error("Docker 연결 또는 API 호출에 실패했습니다.")
        logger.error(f"상세 오류: {e}")