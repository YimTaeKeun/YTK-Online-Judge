FROM python:3.12

# 작업 경로 지정
WORKDIR /work
RUN pip install celery redis python-dotenv

COPY .env /work
COPY celery_beat.py /work

CMD ["celery", "-A", "celery_beat", "beat", "-l", "INFO"]