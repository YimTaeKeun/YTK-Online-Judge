from config.celery import app
from problem_generator.generator import Generator
import random
from util.result_sender import __send_to_server
import json

@app.task(bind=True)
def generate_ai_algorithm_problem(self):
    print(generate_ai_algorithm_problem.name)
    generator = Generator()
    result = generator.generate(self.request.id, random.randint(1, 20))
    con = result.get("problemDesign").get("constraints")
    result.get("problemDesign")["constraints"] = json.dumps(con, ensure_ascii=False)
    __send_to_server(json.dumps(result))
