import json

from openai import OpenAI
from config.env_config import OPENAI_API_KEY
from exception.ai_exception import AIResponseError, AICodeSyntaxError
from problem_generator.correct_code_generator.correct_code_generator_instruction import instruction
from util.decorator import retry


def validate_dict(dic: dict):
    if dic.get("content") is None or \
    dic.get("input_description") is None or \
    dic.get("output_description") is None or \
    dic.get("core_idea") is None or \
    dic.get("constraints") is None: raise ValueError("입력값이 옳지 않습니다.")

def generate(dic: dict):
    validate_dict(dic)
    return _request_to_make_solution(dic)



client = OpenAI(
    api_key=OPENAI_API_KEY,
    timeout=120.0,
    max_retries=2
)


@retry(
    max_attempts=3,
    exceptions=(AIResponseError, AICodeSyntaxError),
)
def _request_to_make_solution(dic: dict) -> str:
    response = client.chat.completions.create(
        model="gpt-6-luna",
        reasoning_effort="medium",
        max_completion_tokens=8192,

        messages=[
            {
                "role": "system",
                "content": instruction
            },
            {
                "role": "user",
                "content": json.dumps(
                    dic,
                    ensure_ascii=False,
                    separators=(",", ":")
                )
            }
        ]
    )

    choice = response.choices[0]

    print("종료 사유:", choice.finish_reason)
    print("토큰 사용량:", response.usage)

    if choice.finish_reason == "length":
        raise AIResponseError("출력 토큰 한도 초과")

    if choice.message.refusal:
        raise RuntimeError(f"응답 거부: {choice.message.refusal}")

    if choice.finish_reason != "stop":
        raise AIResponseError(
            f"비정상 종료: {choice.finish_reason}"
        )

    if not choice.message.content:
        raise AIResponseError("빈 응답 수신")

    solution_code = choice.message.content.strip()

    try:
        compile(solution_code, "<solution>", "exec")
    except SyntaxError as e:
        raise AICodeSyntaxError(
            f"솔루션 코드 문법 오류: {e}"
        ) from e

    print("솔루션 작성 완료")
    print(solution_code)

    return solution_code