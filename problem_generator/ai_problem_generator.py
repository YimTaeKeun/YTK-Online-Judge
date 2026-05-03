"""
해당 모듈은 ai를 이용해 문제를 생성하고, 생성된 문제 데이터를 파이썬 dictionary 형태로 반환합니다.
"""
from google import genai
from google.genai import types
from .system_instruction import system_instruction
from .generated_problem import GeneratedProblem
import re
import json
from problem_generator import code_runner
import os
import random
import zipfile
import logging
from . import problem_save_manager
from config.env_config import GOOGLE_AI_API_KEY, GEMINI_MODEL_NAME
from util.result_sender import send_problem

logger = logging.getLogger(__name__)


class AIProblemGenerator:

    __max_retry = 3 # 실패시 재시도 횟수
    __now_retry = 0
    __ai_result = None


    def __init__(self, task_id: str, test_case_dir_path: str = 'problem_archive', problem_number: int = random.randint(1, 10000)):
        # if test_case_dir_path is None:
        #     test_case_dir_path = str(problem_number)
        test_case_dir_path = f'/work/{test_case_dir_path}/{str(problem_number)}'
        self.test_case_dir_path = test_case_dir_path
        os.makedirs(self.test_case_dir_path, exist_ok=True)
        self.problem_number = problem_number
        self.task_id = task_id

    def generate(self):

        if self.__now_retry >= self.__max_retry:
            logger.warning(f'ai 컨텐츠 생성 오류 - {self.__max_retry}번의 횟수 모두 실패')
            return None

        logger.info('ai 문제 생성 중...')
        try:
            if self.__ai_result is None:
                self.__ai_result = self.__get_ai_response()
        except Exception as e:
            logger.info(f'ai 컨텐츠 생성 실패 {e}')
            self.__now_retry += 1
            return self.generate()

        # self.__save_problem_in_db() # 문제 정보 저장
        self.__send_to_main_server()

        try:
            self.__generate_input_data(self.__ai_result.generator)
            self.__generate_output_data(self.__ai_result.code)
            self.__zip_files()
        except Exception as e:
            logger.info(f'ai 컨텐츠 생성 이후 가공 과정에서 실패 {e}')

    def __generate_input_data(self, generator_code: str):
        # 이미 generator_code에 파일로 저장 지시가 있음
        logger.info('제너레이터 로딩...')
        code_runner.run_python_code_by_string(generator_code)

    def __generate_output_data(self, code: str):
        logger.info('아웃풋 데이터 생성중...')
        cnt = 1
        while True:
            #     output_generator.generate_output(data['generator'], f'input_dir/input{i}.txt')
            if not os.path.exists(f'{self.test_case_dir_path}/input{cnt}.txt'):
                break
            code_runner.run_python_code_by_string(code, f'{self.test_case_dir_path}/input{cnt}.txt', f'{self.test_case_dir_path}/output{cnt}.txt')
            cnt += 1

    def __get_ai_response(self):
        logger.info('ai 응답 시작')
        # TODO api_key는 env로 대체필요
        client = genai.Client(api_key=GOOGLE_AI_API_KEY)
        response = client.models.generate_content(
            model=GEMINI_MODEL_NAME,
            contents='알고리즘 문제를 생성하시오.',
            config=types.GenerateContentConfig(
                system_instruction=system_instruction.replace('{directory_path}', self.test_case_dir_path + '/')
            )
        )
        logger.info('ai 응답 완료')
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

    def __save_problem_in_db(self):
        logger.info('문제 정보 저장')
        print('문제 정보 저장')
        # 문제 정보를 DB에 저장합니다.
        problem_save_manager.save(
            generated_problem=self.__ai_result,
            grading_data_path=self.test_case_dir_path,
            auto_create_table=True
        )
        logger.info('문제 저장 완료')
        print('완료')

    def __send_to_main_server(self):
        logger.info("메인 서버로 문제 정보 전송 중...")
        send_problem(self.task_id, self.__ai_result, f"{self.test_case_dir_path}/{str(self.problem_number)}.zip")

if __name__ == '__main__':
    test = AIProblemGenerator("q233q")
    test.generate()