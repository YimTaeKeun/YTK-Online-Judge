
import logging
import datetime
from functools import wraps
import random, time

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

def retry(
    max_attempts: int = 3, # 최대 재시도 횟수
    delay: float = 2.0, # 딜레이
    backoff: float = 2.0, # 실패시 딜레이 배수
    max_delay: float = 60.0, # 최대 60초 까지
    exceptions: tuple[type[Exception], ...] = (Exception,), # 감지 예외
):
    """
    지정된 예외가 발생하면 함수를 재시도합니다.

    max_attempts: 최초 요청을 포함한 최대 시도 횟수
    delay: 최초 재시도 대기 시간
    backoff: 대기 시간 증가 배율
    max_delay: 최대 대기 시간
    exceptions: 재시도 대상 예외
    """

    if max_attempts < 1:
        raise ValueError("max_attempts는 1 이상이어야 합니다.")

    if delay < 0 or backoff < 1 or max_delay < 0:
        raise ValueError("잘못된 재시도 대기 시간 설정입니다.")

    def real_decorator(func):

        @wraps(func)
        def wrapper(*args, **kwargs):

            for attempt in range(1, max_attempts + 1):
                try:
                    return func(*args, **kwargs)

                except exceptions as e:

                    if attempt == max_attempts:
                        logger.exception(
                            "[%s] 최대 시도 횟수 초과 (%d/%d)",
                            func.__name__,
                            attempt,
                            max_attempts
                        )
                        raise

                    wait = min(
                        delay * (backoff ** (attempt - 1)),
                        max_delay
                    )

                    # 여러 요청이 동시에 재시도되는 상황 방지
                    wait = min(
                        wait + random.uniform(0, wait * 0.2),
                        max_delay
                    )

                    logger.warning(
                        "[%s] %d/%d회 실패 (%s), %.2f초 후 재시도",
                        func.__name__,
                        attempt,
                        max_attempts,
                        type(e).__name__,
                        wait
                    )

                    time.sleep(wait)

        return wrapper

    return real_decorator

