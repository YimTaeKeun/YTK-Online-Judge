import sqlalchemy.exc

from config.db import engine, Base
from sqlalchemy.orm import sessionmaker
from config.db_table import Problem

Session = sessionmaker(bind=engine)

def insert_data():
    try:
        problem = Problem(title="test", content="test content")
        session = Session()
        session.add(problem)
        session.commit()
        print('insert success')
    except sqlalchemy.exc.OperationalError as e:
        if e.__str__().__contains__('no such table'):
            Base.metadata.create_all(engine)
            print('create table success')
            return insert_data()
        else:
            raise e


if __name__ == '__main__':
    insert_data()