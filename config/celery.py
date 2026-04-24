import os, sys

# 프로젝트 루트를 sys.path에 저장
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from celery import Celery
from config.env_config import CELERY_BROKER_HOST_DEV, CELERY_RESULT_BACKEND_HOST_DEV


app = Celery(
    "config",
    broker=CELERY_BROKER_HOST_DEV,
    backend=CELERY_RESULT_BACKEND_HOST_DEV,
)

app.autodiscover_tasks(['config'])