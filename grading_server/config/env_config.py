from dotenv import load_dotenv
import os

load_dotenv()

CELERY_BROKER_URL_DEV = os.getenv("CELERY_BROKER_URL_DEV")
CELERY_RESULT_BACKEND_DEV = os.getenv("CELERY_RESULT_BACKEND_DEV")
DB_URL = os.getenv("DB_URL")

API_HOST = os.getenv("API_HOST")