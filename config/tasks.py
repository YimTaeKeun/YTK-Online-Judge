from config.celery import app
from problem_generator.ai_problem_generator import AIProblemGenerator
import random

@app.task(bind=True)
def generate_ai_algorithm_problem(self):
    print(generate_ai_algorithm_problem.name)
    generator = AIProblemGenerator(
        task_id=self.request.id,
        problem_number=random.randint(1, 1000000000)
    )
    generator.generate()