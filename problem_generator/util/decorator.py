
import logging
import datetime
from functools import wraps

logger = logging.getLogger(__name__)


def trace(func):
    def wrapper(*args, **kwargs):
        now_time = datetime.datetime.now()
        logger.info(f"Executing {func.__name__}()")
        result = func(*args, **kwargs)
        time = datetime.datetime.now() - now_time
        logger.info(f"Executed {func.__name__}() in {time}ms")
        return result
    return wrapper

def retry(max_retry_count: int = 3):
    """
    특정 함수를 일정 횟수 만큼 재시도 하기 위해서 개발한 데코레이터 입니다.
    :param max_retry_count: 최대 재시도 횟수 (1 이상일 것. default: 3)
    """
    def real_decorator(func):

        @wraps(func)
        def wrapper(*args, **kwargs):
            response = None
            for now_retry in range(1, max_retry_count + 1):
                try:
                    response = func(*args, **kwargs)
                    break
                except Exception as e:

                    if now_retry >= max_retry_count:
                        logger.warning(f"오류: {e.__str__()}, 재시도 횟수 총 {max_retry_count}번 모두 실패...")
                        raise
                    logger.warning(f"오류: {e.__str__()}")
                    logger.info(f"메서드({func.__name__}) 오류로 인한 재시도 중...")
            return response
        return wrapper
    return real_decorator

