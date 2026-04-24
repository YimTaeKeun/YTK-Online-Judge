"""
DB 설정
"""
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base


engine = create_engine('sqlite:///db.sqlite3')
Base = declarative_base()

