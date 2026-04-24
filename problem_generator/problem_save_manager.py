from config.db_table import Problem
from config.db import engine, Base
from sqlalchemy.orm import sessionmaker
import sqlalchemy.exc
from .generated_problem import GeneratedProblem

Session = sessionmaker(bind=engine)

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
            grading_data_path=grading_data_path
        )
        session = Session()
        session.add(problem)
        session.commit()
        print('insert success')
    except sqlalchemy.exc.OperationalError as e:
        if not auto_create_table: raise e
        else:
            if e.__str__().__contains__('no such table'):
                Base.metadata.create_all(engine)
                print('create table success')
                return save(auto_create_table=auto_create_table, grading_data_path=grading_data_path, generated_problem=generated_problem)
            else:
                raise e