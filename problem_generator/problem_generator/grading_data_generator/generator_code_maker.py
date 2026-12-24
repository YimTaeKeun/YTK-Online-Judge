
from groq import Groq, BadRequestError, GroqError
from config.env_config import GROQ_API_KEY
from exception.ai_exception import AIEmptyResponseError
from problem_generator.grading_data_generator.generator_instruction import instruction
import json
from problem_generator.grading_data_generator.generator_response_type import GeneratorResponse
from problem_generator.grading_data_generator.data_generator import generate_grading_data
from util.decorator import retry


def validate_dict(dic: dict):
    if dic.get("content") is None or \
    dic.get("input_description") is None or \
    dic.get("output_description") is None or \
    dic.get("core_idea") is None or \
    dic.get("constraints") is None: raise ValueError("입력값이 옳지 않습니다.")

@retry(
    backoff=3.0,
    exceptions=(AIEmptyResponseError, GroqError)
)
def make(dic: dict, solution_code: str):
    # 값 검증
    validate_dict(dic)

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
                    "name": "generator_response",
                    "strict": True,
                    "schema": GeneratorResponse.model_json_schema()
                }
            }
        )

        choice = response.choices[0]

        print("종료 사유:", choice.finish_reason)
        print("토큰 사용량:", response.usage)

        if choice.finish_reason == "length":
            raise RuntimeError("출력 토큰 한도 초과")

        if not choice.message.content:
            raise AIEmptyResponseError("빈 응답 수신")

        d = GeneratorResponse.model_validate_json(
            choice.message.content
        )

        return generate_grading_data(d.example_generator_code, d.grading_generator_code, solution_code)

    except BadRequestError as e:
        body = e.body or {}
        error = body.get("error", body)

        print("오류 코드:", error.get("code"))
        print("오류 메시지:", error.get("message"))
        print("생성 실패 내용:", error.get("failed_generation"))

        raise




