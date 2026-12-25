FROM python:3.12-slim

WORKDIR /work

COPY ./requirements.txt /work
RUN pip install -r requirements.txt
COPY . /work

CMD ["celery", "-A", "config", "worker", "-l", "INFO"]