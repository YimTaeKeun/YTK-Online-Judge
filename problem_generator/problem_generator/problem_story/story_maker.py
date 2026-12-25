"""
    알고리즘 문제를 본격적으로 생성하는 곳입니다.
"""

import json
from groq import Groq, GroqError
from config.env_config import GROQ_API_KEY, OPENAI_API_KEY
from openai import OpenAI

from exception.ai_exception import AIResponseError
from problem_generator.problem_story.story_generator_instruction import instruction
import logging
from problem_generator.problem_story.story_response_type import StoryResponse
from util.decorator import retry
from pydantic import ValidationError

logger = logging.getLogger(__name__)

client = OpenAI(
    api_key=OPENAI_API_KEY,
    timeout=120.0,
    max_retries=2
)



@retry(
    max_attempts=3,
    exceptions=(AIResponseError, ValidationError),
)
def make(architecture: dict):
    response = client.chat.completions.parse(
        model="gpt-6-luna",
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
                    architecture,
                    ensure_ascii=False
                )
            }
        ],
        response_format=StoryResponse
    )

    message = response.choices[0].message

    print("토큰 사용량:", response.usage)

    if message.refusal:
        raise RuntimeError(message.refusal)

    if message.parsed is None:
        raise AIResponseError("응답 파싱 실패")

    return message.parsed.model_dump()

if __name__ == "__main__":
    from problem_generator.problem_design.problem_seeder import ProblemSeeder
    from problem_generator.problem_design.problem_theme import get_random_theme

    # problem_seeder = ProblemSeeder()
    # first = problem_seeder.build(10)
    # story_dict = {
    #     "difficulty": 10,
    #     "theme": get_random_theme(),
    #     "core_idea": data.get("core_idea"),
    #     "constraints": data.get("constraints")
    # }
