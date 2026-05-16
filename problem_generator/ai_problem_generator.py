"""
해당 모듈은 ai를 이용해 문제를 생성하고, 생성된 문제 데이터를 파이썬 dictionary 형태로 반환합니다.
"""
from pathlib import Path
from ai import request_to_ai
from problem_inspector.ai_input_code_generator import get_generator_ai_response, generate_output_data

from google import genai
from google.genai import types
from .system_instruction import system_instruction, system_instruction2
from .generated_problem import GeneratedProblem
import re
import json
from problem_generator import code_runner
import os
import random
import zipfile
import logging
from config.env_config import GOOGLE_AI_API_KEY, GEMINI_MODEL_NAME
from util.result_sender import send_problem
import pathlib
from util.decorator import trace

logger = logging.getLogger(__name__)


class AIProblemGenerator:

    __max_retry = 3 # 실패시 재시도 횟수
    __now_retry = 0 # 현재 재시도 횟수
    __ai_result = None


    def __init__(self, task_id: str, test_case_dir_path: str = 'problem_archive', problem_number: int = random.randint(1, 1000000000)):
        # 채점용 테스트 케이스가 들어갈 경로를 의미합니다.
        while True:
            # test_case_dir_path = f'/work/{test_case_dir_path}/{str(problem_number)}'
            test_case_dir_path = f'{test_case_dir_path}/{str(problem_number)}'
            self.test_case_dir_path = test_case_dir_path
            path = Path(self.test_case_dir_path)
            if pathlib.Path.exists(path):
                logger.warning("문제 번호 겹침 현상 발생...재시도")
                problem_number = random.randint(1, 1000000000)
                continue
            os.makedirs(self.test_case_dir_path, exist_ok=True)
            break
        self.problem_number = problem_number
        self.task_id = task_id

    @trace
    def generate(self):
        # 재시도 횟수를 체크합니다.
        if not self.__check_retry(): return None

        logger.info('ai 문제 생성 중...')
        try:
            if self.__ai_result is None:
                # 문제를 생성합니다.
                self.__ai_result = self.__get_ai_response()
        except Exception as e:
            logger.info(f'ai 컨텐츠 생성 실패 {e}')
            self.__now_retry += 1
            return self.generate()

        logger.info("문제 생성 완료")
        response = get_generator_ai_response(
            self.__ai_result.content,
            self.__ai_result.limits.input_limit,
            self.__ai_result.input_ex,
            self.__ai_result.output_ex,
            self.__ai_result.code,
            self.__ai_result.generation_plan
        )
        logger.info("실행 완료")
        # logger.info(response)
        i = 1
        for each in response:
            logger.info(each)
            generate_output_data(each, self.test_case_dir_path, i)
            i += each.case_count

        logger.info("채점용 입력 데이터 생성 완료")

        # 서버로 데이터를 전송합니다.
        self.__send_to_main_server()
        #
        try:
            # 채점용 데이터를 생성
            self.__generate_grading_data()
        except Exception as e:
            os.rmdir(self.test_case_dir_path) # 생성했던 테스트 케이스 데이터 폴더를 삭제합니다.
            logger.info(f'ai 컨텐츠 생성 이후 가공 과정에서 실패 {e}')

    def __generate_input_data(self, generator_code: str):
        # 이미 generator_code에 파일로 저장 지시가 있음
        logger.info('채점용 입력 데이터 생성중...')
        code_runner.run_python_code_by_string(generator_code)

    @trace
    def __generate_grading_data(self):
        # self.__generate_input_data(self.__ai_result.generator)
        self.__generate_output_data(self.__ai_result.code)
        self.__zip_files()

    def __generate_output_data(self, code: str):
        logger.info('채점용 아웃풋 데이터 생성중...')
        cnt = 1
        while True:
            if not os.path.exists(f'{self.test_case_dir_path}/input{cnt}.txt'):
                break
            code_runner.run_python_code_by_string(code, f'{self.test_case_dir_path}/input{cnt}.txt', f'{self.test_case_dir_path}/output{cnt}.txt')
            cnt += 1

    @trace
    def __get_ai_response(self):
        response = request_to_ai.send(
            # system_instruction=system_instruction.replace('{directory_path}', self.test_case_dir_path + '/'),
            system_instruction=system_instruction2,
            contents="알고리즘 문제를 생성하시오."
        )
        data = self.__trim_data(response.text)
        logger.info(data)
        return GeneratedProblem(data)

    def __trim_data(self, raw_data):
        result = re.sub(r"^```json\s*|\s*```$", "", raw_data.strip())
        data = json.loads(result)
        return data

    def __zip_files(self):
        """
        출력 파일들을 압축시킵니다.
        :return:
        """
        logger.info('입력 데이터 압축 중...')
        zip_file = zipfile.ZipFile(self.test_case_dir_path + f"/{self.problem_number}.zip", "w")  # "w": write 모드
        for file in os.listdir(self.test_case_dir_path):
            if file.endswith('.txt'):
                file_path = os.path.join(self.test_case_dir_path, file)
                zip_file.write(
                file_path,
                arcname=file,
                compress_type=zipfile.ZIP_DEFLATED
                )
                os.remove(file_path) # 압축에 넣었으면 삭제
        zip_file.close()

        logger.info(f'{self.test_case_dir_path}에 압축 완료')


    def __send_to_main_server(self):
        """
        생성된 문제를 서버로 보냅니다.
        :return:
        """
        logger.info("메인 서버로 문제 정보 전송 중...")
        send_problem(self.task_id, self.__ai_result, f"{self.test_case_dir_path}/{str(self.problem_number)}.zip")

    def __check_retry(self):
        if self.__now_retry >= self.__max_retry:
            os.rmdir(self.test_case_dir_path)  # 생성했던 테스트 케이스 데이터 폴더를 삭제합니다.
            logger.warning(f'ai 컨텐츠 생성 오류 - {self.__max_retry}번의 횟수 모두 실패')
            return False
        return True




if __name__ == '__main__':
    test = AIProblemGenerator("q233q")
    test.generate()