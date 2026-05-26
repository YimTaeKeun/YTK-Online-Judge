from .celery import app
from java import grading_system
from util.result_sender import send


@app.task(bind=True)
def execute_grading_system(
        self,
        lang: str,
        source_code: str,
        grading_data_path: str,
        time_out_seconds: float,
        memory_limit_mb: int):

    raw = ""
    if lang == 'java':
        raw = grading_system.execute("java", grading_data_path, source_code, time_out_seconds, memory_limit_mb)
    elif lang == 'python':
        raw = grading_system.execute("python", grading_data_path, source_code, time_out_seconds, memory_limit_mb)

    else: raise ValueError(f"{lang}은(는) 지원하지 않는 언어입니다.")

    if raw is None:
        send(self.request.id, "")
    else:
        send(self.request.id, raw)