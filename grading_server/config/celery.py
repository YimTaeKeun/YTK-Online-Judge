import os, sys
# 프로젝트 루트를 sys.path에 저장
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from celery import Celery
from .env_config import CELERY_RESULT_BACKEND_DEV, CELERY_BROKER_URL_DEV



app = Celery(
    "config",
    broker=CELERY_BROKER_URL_DEV,
    backend=CELERY_RESULT_BACKEND_DEV
)

app.autodiscover_tasks(['config'])