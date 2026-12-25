"""
해당 파일은 생성형 인공지능을 활용하여 문제를 직접 생성하는 역할을 하는 "서비스" 단계의 모듈입니다.
해당 파일에서는 모듈화 했던 각각 기능들을 하나로 모아 최종 문제를 만들어내는 역할을 합니다.

# Generator 클래스 흐름
    1. 내부 코드를 통한 problem_design 설계 (a)
    2. (a)에서 나온 플랜이 기존 문제와 겹치지 않는지 검증
    3. (a)에서 나온 디자인과 랜덤 테마를 합쳐 생성형 AI에 스토리(b)와 채점 데이터 생성 위한 제너레이터 생성 플랜(c) 작성 지시
    4. (c)를 이용하여 채점 데이터 생성
        3-1. (c)의 example을 통해 예제 데이터 확보 및 검증
        3-2. 나머지 제너레이터를 통해 채점 데이터 생성 및 저장 (경로 반환 (d))
    5. (b)의 스토리, (c)의 (검증된) 예제 데이터, (d)의 경로를 이용하여 api 서버로 전송
"""""
from dataclasses import dataclass
from uuid import UUID

from problem_generator.problem_design.problem_seeder import ProblemSeeder
from problem_generator.problem_design.problem_theme import get_random_theme
from problem_generator.problem_story import story_maker
from problem_generator.grading_data_generator import generator_code_maker as gd_maker
from problem_generator.correct_code_generator.generator import generate as solution_code_build

class Generator:
    """ 
        클래스 메서드 정의
        1. __design_problem(self): 문제를 설계 합니다.
        2. __validate_design(self): 문제 설계를 검증합니다.
        3. __generate_story_and_grading_data_plan(self): 문제 및 채점 데이터 플랜을 제작합니다.
        4. __generate_solution_code(self): 솔루션 코드를 작성합니다.
        4. __generate_grading_data(self): 채점 데이터를 생성합니다.
        5. generate(self): 문제를 생성합니다. 외부에서 사용하는 메서드 입니다.
    """""
    __retry_cnt = 5 # 최대 5번 재시도


    def __init__(self):
        self.problem = Problem("default", "default", [], 0, "default", "default")


    def generate(self, task_id: str, level: int):
        """
            문제를 생성합니다.
        """""
        # 디자인 초안 생성
        drat = None
        second = None
        for i in range(self.__retry_cnt):
            draft, second = self.__design_problem(level)

            # 검증이 되면 통과
            if self.__validate_design(second): break
            else: print("검증 실패... 디자인 추출 재시도")
        else: return
        # 초안을 이용한 스토리 및 플래너 생성
        story_and_plan = self.__generate_story_and_grading_data_plan(level, second)
        # 스토리와 제너레이터 플랜 분리
        # 정답 코드도 받아와야함.
        self.problem.title = story_and_plan.get("title")
        self.problem.content = story_and_plan.get("content")
        self.problem.difficulty = level
        self.problem.input_description = story_and_plan.get("input_description")
        self.problem.output_description = story_and_plan.get("output_description")

        solution_code = self.__generate_solution_code(second, story_and_plan)
        grading_data = self.__generate_grading_data(second, story_and_plan, solution_code)
        """
        grading_data schema
        {
            "task_id": task_id,
            "zip_path": str(zip_path),
            "case_count": len(paths),
            "examples": [
                {
                    "example_input": in_ex,
                    "example_output": out_ex
                }
            ]
        }
        """
        print(grading_data)

        # TODO 고치기
        dic = {
            "taskId": task_id,
            "title": self.problem.title,
            "content": self.problem.content,
            "inputDescription": self.problem.input_description,
            "outputDescription": self.problem.output_description,
            "inputEx": grading_data.get("examples")[0].get("example_input"),
            "outputEx": grading_data.get("examples")[0].get("example_output"),
            "limits": {
                "memory": second.get("limits").get("memory"),
                "time": second.get("limits").get("time"),
                "etcLimit": second.get("limits").get("etc_limit"),
            },
            "gradingDataPath": grading_data.get("zip_path"),
            "difficulty": self.problem.difficulty,
            "tags": draft.get("primary_algorithms") + draft.get("secondary_algorithms"),
            "problemDesign": {
                "coreIdea": second.get("core_idea"),
                "constraints": second.get("constraints")
            },
            "solutionCode": solution_code
        }

        print("생성이 완료되었습니다.")

        print(dic)

        return dic


    def __design_problem(self, level: int):
        """
            문제를 설계합니다.
        """""
        print("문제 설계 중...")
        seeder = ProblemSeeder()
        draft, build_dict = seeder.build(level)
        print("문제 설계완")
        print(build_dict)
        return draft, build_dict

    def __validate_design(self, design_draft: dict):
        """
            디자인을 검증합니다.
            True: 검증 성공. 계속 진행 가능
            False: 검증 실패. 새로운 디자인 생성
        """""
        return True

    def __generate_story_and_grading_data_plan(self, level, build_dict: dict):
        """
            문제 및 채점 데이터 플랜을 제작합니다.
        """""
        print("문제 스토리 생성")
        story_dict = {
            "difficulty": level,
            "theme": get_random_theme(),
            "core_idea": build_dict.get("core_idea"),
            "constraints": build_dict.get("constraints")
        }
        print("아래 내용을 가지고 갈거임")
        print(story_dict)
        result = story_maker.make(story_dict)
        print("문제 스토리 생성 완")
        print(result)
        return result

    def __generate_solution_code(self, design: dict, story):
        request = {
            "content": story.get("content"),
            "input_description": story.get("input_description"),
            "output_description": story.get("output_description"),
            "core_idea": design.get("core_idea"),
            "constraints": design.get("constraints")
        }
        return solution_code_build(request)


    def __generate_grading_data(self, design: dict, story: dict, solution_code: str):
        """
        채점 데이터를 생성합니다.
        """""
        request = {
            "content": story.get("content"),
            "input_description": story.get("input_description"),
            "output_description": story.get("output_description"),
            "core_idea": design.get("core_idea"),
            "constraints": design.get("constraints")
        }
        result = gd_maker.make(request, solution_code)
        print("제너레이터 코드 생성 완료")
        print(result)
        return result


@dataclass
class Problem:
    title: str
    content: str
    tags: list
    difficulty: int
    input_description: str
    output_description: str

    def __str__(self) -> str:
        return f"{self.title} {self.difficulty} {self.input_description} {self.output_description}"


if __name__ == "__main__":
    import uuid
    generator = Generator()
    generator.generate(str(uuid.uuid4()), 10)