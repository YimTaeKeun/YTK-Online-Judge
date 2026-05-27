"""
AI Function Calling에 이용할 툴을 정의 합니다.
"""
import requests
from config.env_config import API_HOST

def find_by_problem_title(title: str):
    """
    Searches and retrieves a problem or related entity based on its title. This function
    performs a lookup operation using the provided title to locate and potentially
    return matching results.

    :param title: The title of the problem to search for.
    :type title: str
    :return: The result of the search operation, which may vary depending on the implementation,
        such as a matching problem object or None if no match is found.
    :rtype: Any
    """
    try:
        end_point = '/problems/all'
        url = f"http://{API_HOST}{end_point}"
        response = requests.get(url, params={"title": title})
        return response.text
    except Exception:
        return {
            "error": "함수 호출 중 오류가 발생했습니다."
        }

def find_by_problem_number(problem_number: int):
    """
    Finds and returns the corresponding problem details based on the given
    problem number. This function is useful for retrieving specific problem
    details from a dataset or a collection.

    :param problem_number: The unique identifier for the problem to be found.
    :type problem_number: int
    :return: The details of the problem associated with the given problem number.
    :rtype: Any
    """
    try:
        end_point = f'/problems/{problem_number}'
        url = f"http://{API_HOST}{end_point}"
        response = requests.get(url)
        return response.text
    except Exception:
        return {
            "error": "함수 호출 중 오류가 발생했습니다."
        }