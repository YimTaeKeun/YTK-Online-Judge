from config.env_config import API_HOST
import requests
import json
import logging

logger = logging.getLogger(__name__)

__all__ = ["send"]


def send(task_id: str, raw_message: str):
    # 메시지를 가공한다.
    status, processed_message = __processing_message(raw_message)
    # 메시지를 보낸다.
    try:
        __send_to_server(task_id, status, processed_message)
    except requests.exceptions.ConnectionError as e:
        # 서버 통신 오류 대비
        logger.warning(f"API 서버와 연결에 실패했습니다. {e.__str__()}")

def __processing_message(raw_message: str):
    status = ""
    processed_message = ""
    if raw_message == "ALL_CORRECT": status = "COMPLETE"
    elif raw_message == "PROCESSING": status = "PROCESSING"
    elif "TLE" in raw_message:
        status = "TIME_LIMIT_EXCEEDED"
        processed_message = "시간 초과"
    elif "MLE" in raw_message:
        status = "MEMORY_LIMIT_EXCEEDED"
        processed_message = "메모리 초과"
    elif "RUNTIME_ERROR" in raw_message:
        status = "RUNTIME_ERROR"
        processed_message = "런타임 에러 발생"
    elif "WRONG" in raw_message:
        status = "WRONG"
        temp = raw_message.split("<EXPECTED>\n")[1]
        expected = temp.split("<ACTUAL>\n")[0]
        actual = temp.split("<ACTUAL>\n")[1]
        processed_message = f"기대 값({expected})과 실제 값({actual})이 서로 다릅니다."
    elif "ERROR" in raw_message:
        status = "WRONG"
        processed_message = raw_message.split(" ")[1]
    else:
        status = "SERVER_ERROR"
        processed_message = "서버 오류"

    return status, processed_message

def __send_to_server(task_id: str, status: str, processed_message: str):
    # 메시지를 직접 서버에 보냅니다.
    end_point = '/submissions/result'
    url = f'http://{API_HOST}{end_point}'
    data = {
        'taskId': task_id,
        'status': status,
        'message': processed_message
    }
    data = json.dumps(data)
    requests.post(
        url=url,
        data=data,
        headers={'Content-Type': 'application/json'}
    )