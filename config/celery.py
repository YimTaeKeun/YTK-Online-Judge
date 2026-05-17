import os, sys

# 프로젝트 루트를 sys.path에 저장
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from celery import Celery
from config.env_config import CELERY_BROKER_HOST, CELERY_RESULT_BACKEND_HOST, PROFILE
from celery.signals import worker_ready
import logging

logger = logging.getLogger(__name__)


app = Celery(
    "config",
    broker=CELERY_BROKER_HOST,
    backend=CELERY_RESULT_BACKEND_HOST,
)

app.autodiscover_tasks(['config'])

# 앱 준비 후 바로 실행
@worker_ready.connect
def prepare_app(sender, **kwargs):
    logger.info(f"프로필: {PROFILE}")