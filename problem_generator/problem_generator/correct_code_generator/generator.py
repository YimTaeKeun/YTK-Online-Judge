
from groq import Groq, BadRequestError, GroqError
from config.env_config import GROQ_API_KEY
from exception.ai_exception import AIResponseError, AICodeSyntaxError
from problem_generator.correct_code_generator.correct_code_response_type import CorrectCodeResponse
from problem_generator.correct_code_generator.correct_code_generator_instruction import instruction
import json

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



@retry(
    max_attempts=3,
    exceptions=(AIResponseError, GroqError),
)
def _request_to_make_solution(dic: dict):
    client = Groq(
        api_key=GROQ_API_KEY
    )

    try:
        response = client.chat.completions.create(
            model="openai/gpt-oss-120b",

            reasoning_effort="low",
            max_completion_tokens=4096,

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
            ],

            response_format={
                "type": "json_schema",
                "json_schema": {
                    "name": "solution_response",
                    "strict": True,
                    "schema": CorrectCodeResponse.model_json_schema()
                }
            }
        )

        choice = response.choices[0]

        print("종료 사유:", choice.finish_reason)
        print("토큰 사용량:", response.usage)

        if choice.finish_reason == "length":
            raise RuntimeError("출력 토큰 한도 초과")

        if not choice.message.content:
            raise RuntimeError("빈 응답 수신")

        d = CorrectCodeResponse.model_validate_json(
            choice.message.content
        )

        print("솔루션 작성 완료")
        print(d.solution_code)

        try:
            compile(d.solution_code, "<solution>", "exec")
        except SyntaxError as e:
            raise AICodeSyntaxError("문법오류 솔루션 코드 생성")

        return d.solution_code

    except BadRequestError as e:
        body = e.body or {}
        error = body.get("error", body)

        print("오류 코드:", error.get("code"))
        print("오류 메시지:", error.get("message"))
        print("생성 실패 내용:", error.get("failed_generation"))

        raise