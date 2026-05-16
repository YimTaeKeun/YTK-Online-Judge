from celery import Celery
from celery.schedules import crontab
import os
from dotenv import load_dotenv
from datetime import timedelta

load_dotenv()


app = Celery('tasks', broker=os.getenv("CELERY_BROKER_HOST_DEV"), backend=os.getenv("CELERY_RESULT_BACKEND_HOST_DEV"))

app.conf.beat_schedule = {
    'problem_generate':{
        'task': 'config.tasks.generate_ai_algorithm_problem',
        'schedule': timedelta(hours=1) # 1시간 마다 작동되도록 설계
    }
}