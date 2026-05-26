
from typing import Literal
import sys

# 채점 가능 언어
available_lang = Literal["java", "python"]

current_module = sys.modules[__name__]


# java 설정
java_file_name = "Main.java"
java_compile_shell = rf"javac /work/Main.java"
java_running_cmd = r"java -Xmx{memory_limit_mb}m -cp /work Main"
java_docker_image_name = "eclipse-temurin:17-jdk"

# python 설정
python_file_name = "main.py"
python_running_cmd = r"python /work/main.py"
python_docker_image_name = "python:3.12-slim"

grading_shell = r"""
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

                            if timeout {time_out_seconds}s {run_command} < "$input_file" > "$tmp_out" 2> "$tmp_err"; then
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
                                echo "LIMIT_MS:{limit_ms}"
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
# time_out_seconds, memory_limit_mb 설정 해줘야 함



def get_file_name(lang: available_lang):
    # 각 언어에 맞는 파일명 반환
    return getattr(current_module, f"{lang}_file_name", None)

def get_docker_image(lang: available_lang):
    # 각 언어에 맞는 도커 이미지 반환
    return getattr(current_module, f"{lang}_docker_image_name", None)

def get_grading_shell(time_out_seconds, memory_limit_mb, lang: available_lang):
    global grading_shell
    run_command = ""
    if lang == "java":
        run_command = java_running_cmd.format(memory_limit_mb=memory_limit_mb)
    limit_ms = int(time_out_seconds * 1000)
    return grading_shell.format(time_out_seconds=time_out_seconds, memory_limit_mb=memory_limit_mb, limit_ms=limit_ms, run_command=run_command)

def get_full_command_shell(time_out_seconds, memory_limit_mb, lang: available_lang):
    global grading_shell

    # 컴파일을 필요로 하지 않는 언어
    no_compile_lang_list = ["python"]

    # 프로그램 실행 커맨드 설정
    limit_ms = int(time_out_seconds) * 1000
    run_command = getattr(current_module, f"{lang}_running_cmd", None)

    # java에 포맷팅 필요하므로
    if lang == "java":
        run_command = run_command.format(memory_limit_mb=memory_limit_mb)

    gr_shell = grading_shell.format(time_out_seconds=time_out_seconds, memory_limit_mb=memory_limit_mb, limit_ms=limit_ms,
                         run_command=run_command)


    if lang not in no_compile_lang_list: # 컴파일을 해야한다면
        # 컴파일 shell 설정
        compile_shell = getattr(current_module, f"{lang}_compile_shell", None)

        return rf"""
        set -eu
        {compile_shell}
        {gr_shell}
        """

    else: # 컴파일을 하지 않아도 된다면
        return rf"""
        set -eu
        {gr_shell}
        """