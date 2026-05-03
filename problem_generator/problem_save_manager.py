from config.db_table import Problem
from config.db import engine, Base
from sqlalchemy.orm import sessionmaker
from .generated_problem import GeneratedProblem
from sqlalchemy_utils import create_database, database_exists

Session = sessionmaker(bind=engine)

excFlag = False

def save(generated_problem: GeneratedProblem, grading_data_path: str, auto_create_table: bool = True):
    try:
        problem = Problem(
            title=generated_problem.title,
            content=generated_problem.content,
            input_description=generated_problem.input_description,
            output_description=generated_problem.output_description,
            memory=generated_problem.limits.memory,
            time=generated_problem.limits.time,
            input_ex=generated_problem.input_ex,
            output_ex=generated_problem.output_ex,
            grading_data_path=grading_data_path,
            status="pending"
        )
        session = Session()
        session.add(problem)
        session.commit()
        print('insert success')
    except Exception as e:
        global excFlag
        if excFlag: raise e # db 테이블 문제가 아닐 경우 아웃

        excFlag = True
        if not database_exists(engine.url):
            create_database(engine.url)
            print(
                'db create success'
            )
        if not auto_create_table: raise e
        Base.metadata.create_all(engine)
        print('table create success')
        return save(auto_create_table=auto_create_table, grading_data_path=grading_data_path,
                    generated_problem=generated_problem)