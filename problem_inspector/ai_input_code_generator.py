
# 문제, 예제 입/출력, 정답 코드, 제너레이터 생성 방향성을 파라미터로 받음
from ai import request_to_ai
from .system_instruction import system_instruction
import json
from .generator_response import GeneratorResponse
import re
import random
import problem_generator.code_runner as code_runner

def get_generator_ai_response(
        problem: str,
        input_constraints: str,
        input_ex: str,
        output_ex: str,
        answer_code: str,
        generation_plan: str
):
    dic = {
        "problem": problem,
        "input_constraints": input_constraints,
        "input_example": input_ex,
        "output_example": output_ex,
        "answer_code": answer_code,
        "generation_plan": generation_plan
    }

    response = request_to_ai.send(
        system_instruction=system_instruction,
        contents=json.dumps(dic)
    )
    print(response.text)

    response = re.sub(r"^```json\s*|\s*```$", "", response.text.strip())

    return json.loads(response, object_hook=GeneratorResponse)
    # return json.loads(response)

def generate_output_data(ai_response: GeneratorResponse, output_path: str, start_idx: int):
    seed_str = str(random.randint(1, 10000))
    if not ai_response.case_count:
        print("오류")
        return

    for idx in range(ai_response.case_count):
        idx_str = str(start_idx + idx)
        l = [seed_str, idx_str]
        code_runner.run_python_code_by_string(
            ai_response.code,
            output_path=output_path + f'/input{idx_str}.txt',
            argv=l
        )
