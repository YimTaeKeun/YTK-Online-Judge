from config.celery import app
from problem_generator.ai_problem_generator import AIProblemGenerator

@app.task
def generate_ai_algorithm_problem():
    generator = AIProblemGenerator()
    generator.generate()