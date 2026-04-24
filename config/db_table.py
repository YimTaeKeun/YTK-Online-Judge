from .db import Base
from sqlalchemy import Column, Integer, CLOB, String


class Problem(Base):
    __tablename__ = "problem"

    id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(255), nullable=False)
    content = Column(CLOB, nullable=False)
    input_description = Column(CLOB, nullable=False)
    output_description = Column(CLOB, nullable=False)
    # limits
    memory = Column(String(255), nullable=False)
    time = Column(String(255), nullable=False)
    input_ex = Column(CLOB, nullable=True)
    output_ex = Column(CLOB, nullable=True)

    # 채점 데이터 저장 경로
    grading_data_path = Column(String(255), nullable=False)