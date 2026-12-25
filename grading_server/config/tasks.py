from celery.signals import task_failure

from .celery import app
from java import grading_system
from util.result_sender import send
import logging

logger = logging.getLogger(__name__)


@app.task(bind=True)
def execute_grading_system(
        self,
        lang: str,
        source_code: str,
        grading_data_path: str,
        time_out_seconds: float,
        memory_limit_mb: int):

    # 채점 중잉라는 것을 표기
    send(self.request.id, "PROCESSING")

    raw = ""
    if lang == 'java':
        raw = grading_system.execute("java", grading_data_path, source_code, 2 * time_out_seconds + 1, memory_limit_mb)
    elif lang == 'python':
        raw = grading_system.execute("python", grading_data_path, source_code, 3 * time_out_seconds + 2, memory_limit_mb)
    else:
        send(self.request.id, "SERVER_ERROR")
        raise ValueError(f"{lang}은(는) 지원하지 않는 언어입니다.")

    if raw is None:
        send(self.request.id, "")
    else:
        send(self.request.id, raw)

@task_failure.connect
def task_failure_handler(sender, exception, **kwargs):
    # 작업에 실패했을 때
    logger.info(f'taskid: {sender.request.id} failed. {exception}')
    task_id = sender.request.id
    send(task_id, f"ERROR {exception}")
