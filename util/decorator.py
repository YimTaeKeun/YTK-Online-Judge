
import logging
import datetime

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