from .db import Base
from sqlalchemy import Column, Integer, String
from sqlalchemy.dialects.mysql import LONGTEXT


class Problem(Base):
    __tablename__ = "problem"

    id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(255), nullable=False)
    content = Column(LONGTEXT, nullable=False)
    input_description = Column(LONGTEXT, nullable=False)
    output_description = Column(LONGTEXT, nullable=False)
    # limits
    memory = Column(String(255), nullable=False)
    time = Column(String(255), nullable=False)
    input_ex = Column(LONGTEXT, nullable=True)
    output_ex = Column(LONGTEXT, nullable=True)

    # 채점 데이터 저장 경로
    grading_data_path = Column(String(255), nullable=False)

    # 문제 상태
    status = Column(String(255), nullable=False)