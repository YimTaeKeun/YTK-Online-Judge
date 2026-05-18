from problem_generator.generated_problem import GeneratedProblem
import json
from config.env_config import API_HOST
import requests
import logging

logger = logging.getLogger(__name__)

def send_problem(task_id: str, problem_data: GeneratedProblem, grading_data_path: str):
    # dump된 json 형태로 가공한다.
    processed_data = __process_data(task_id, problem_data, grading_data_path)
    try:
        __send_to_server(processed_data)
    except requests.exceptions.ConnectionError as e:
        # 서버 통신 오류 대비
        logger.warning(f"API 서버와 연결에 실패했습니다. {e.__str__()}")


def __send_to_server(processed_data: str):
    end_point = "/problems/save-gen"
    url = f"http://{API_HOST}{end_point}"
    headers = {
        "Content-Type": "application/json"
    }
    requests.post(url, headers=headers, data=processed_data)


def __process_data(task_id: str, problem_data: GeneratedProblem, grading_data_path: str):
    dic = {
        "taskId": task_id,
        "title": problem_data.title,
        "content": problem_data.content,
        "inputDescription": problem_data.input_description,
        "outputDescription": problem_data.output_description,
        "inputEx": problem_data.input_ex[0],
        "outputEx": problem_data.output_ex[0],
        "limits": {
            "memory": problem_data.limits.memory,
            "time": problem_data.limits.time,
            "etcLimit": problem_data.limits.etc_limit
        },
        "gradingDataPath": grading_data_path,
        "difficulty": problem_data.difficulty,
        "tags": problem_data.algorithm_tags
    }
    return json.dumps(dic)