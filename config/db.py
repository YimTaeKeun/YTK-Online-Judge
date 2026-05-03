"""
DB 설정
"""
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from config.env_config import DB_URL
from sqlalchemy_utils import database_exists, create_database
import logging

logger = logging.getLogger(__name__)

engine = create_engine(DB_URL)
Base = declarative_base()



if not database_exists(engine.url):
    create_database(engine.url)
    logger.info("Database created!")
