"""""
    설계된 문제 초안을 검토합니다.
    1차 초안 생성 -> AI에 요청하여 핵심 풀이법 (core_idea)을 생성한 문제 설계도 이후에 해당 검증기를 통과합니다.
"""""
import requests
from config.env_config import API_HOST
import json

class DesignValidator:

    def get_existing_designs(self, tags):
        """
            api 서버로부터 기존에 존재하는 tags들을 바탕으로 문제들 목록을 모두 가져옵니다.
            {
                "problemNumber": 0,
                "difficulty": 0,
                "coreIdea": "",
                "constraints": "",
                "tags": []
            }
            형식의 리스트 형태로 날라옴
        """""
        request_tags = ",".join(tags)
        end_point = "/internal/problem/design"
        try:
            response = requests.get(f"{API_HOST}{end_point}", params={"tags": tags})
        except requests.exceptions.RequestException as e:
            # 로깅 출력
            return []

        return json.loads(response.text)


class IdeaSimilarityValidator:
    """
        코사인 유사도를 이용하여 유사도를 매깁니다.
    """
    pass