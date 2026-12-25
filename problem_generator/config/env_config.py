import os

from dotenv import load_dotenv

import logging

logger = logging.getLogger(__name__)

load_dotenv()

PROFILE = os.getenv("PROFILE")

logger.info(f"현재 프로필: {PROFILE}")

# 개발 환경인가
def is_dev(): return PROFILE == "dev"

# 배포 환경인가
def is_prod(): return PROFILE == "prod"



# AI 관련
GOOGLE_AI_API_KEY = os.getenv("GOOGLE_AI_API_KEY")
GEMINI_MODEL_NAME = os.getenv("GEMINI_MODEL_NAME")
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

# 셀러리 MQ 관련
CELERY_BROKER_HOST= os.getenv("CELERY_BROKER_HOST_DEV") if is_dev() else os.getenv("CELERY_BROKER_HOST_PROD")
CELERY_RESULT_BACKEND_HOST = os.getenv("CELERY_RESULT_BACKEND_HOST_DEV") if is_dev() else os.getenv("CELERY_RESULT_BACKEND_HOST_PROD")

# API 통신 관련
API_HOST = os.getenv("API_HOST_DEV") if is_dev() else os.getenv("API_HOST_PROD")
