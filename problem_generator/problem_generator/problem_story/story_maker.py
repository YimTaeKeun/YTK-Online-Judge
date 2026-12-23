"""
    알고리즘 문제를 본격적으로 생성하는 곳입니다.
"""

import json
from groq import Groq
from config.env_config import GROQ_API_KEY
from problem_generator.problem_story.story_generator_instruction import instruction
import logging
from problem_generator.problem_story.story_response_type import StoryResponse

logger = logging.getLogger(__name__)


def make(architecture: dict):
    client = Groq(
        api_key=GROQ_API_KEY
    )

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
                "content": json.dumps(architecture, ensure_ascii=False)
            }
        ],
        response_format={
            "type": "json_schema",
            "json_schema": {
                "name": "story_response",
                "strict": True,
                "schema": StoryResponse.model_json_schema()
            }
        },
    )
    result = StoryResponse.model_validate_json(response.choices[0].message.content)
    return result.model_dump()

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
