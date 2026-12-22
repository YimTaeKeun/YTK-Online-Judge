"""
    알고리즘 문제를 본격적으로 생성하는 곳입니다.
"""

import json
from groq import Groq
from config.env_config import GROQ_API_KEY
from story_generaotr_instruction import instruction
import logging

logger = logging.getLogger(__name__)


def make(architecture: dict):
    client = Groq(
        api_key=GROQ_API_KEY
    )
    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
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
            "type": "json_object"
        }
    )
    return response.choices[0].message.content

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
