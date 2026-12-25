import json
from config.env_config import API_HOST
import requests
import logging

logger = logging.getLogger(__name__)


def __send_to_server(processed_data: str):
    end_point = "/problems/save-gen"
    url = f"http://{API_HOST}{end_point}"
    headers = {
        "Content-Type": "application/json"
    }
    try:
        requests.post(url, headers=headers, data=processed_data)
    except requests.exceptions.ConnectionError as e:
        logger.warning(f"API 서버와 연결에 실패했습니다. {e.__str__()}")
