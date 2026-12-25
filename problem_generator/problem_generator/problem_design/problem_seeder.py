import random

from problem_generator.problem_design.algorithm_node import Grade, AlgorithmNode
from problem_generator.problem_design.algorithm_tree import ALGORITHM_TREE
from queue import Queue
from problem_generator.problem_design.algorithm_compatibility import COMPATIBILITY_MAP
from groq import Groq, GroqError
import json
from config.env_config import GROQ_API_KEY
from problem_generator.problem_design.algorithm_planner_system_instruction import instruction
from util.decorator import retry

"""
    난이도 구분
    BASIC 레벨에서 핵심 알고리즘 최소 1개와 보조 알고리즘 없음
    INTERMEDIATE 레벨에서 핵심 알고리즘 1개와 보조 알고리즘 1개까지
    ADVANCED 레벨에서 핵심 알고리즘 최대 2개와 보조 알고리즘 최대 2개
    EXPERT 레벨에서 핵심 알고리즘 최대 2개와 보조 알고리즘 최대 2개
"""
"""
    TODO 일단 난이도별 정교하게 다듬는 작업은 다음에 한다.
    아래 
"""
class ProblemSeeder:
    activation_level = 30 # 30 단계 까지만 활성화
    algorithm_mixer = [
        [[], []],
        [[1, 1], [0, 0]], # BASIC 레벨에서 핵심 알고리즘 최소 1개와 보조 알고리즘 없음
        [[1, 1], [0, 1]], # INTERMEDIATE 레벨에서 핵심 알고리즘 1개와 보조 알고리즘 1개까지
        [[1, 2], [0, 2]], # ADVANCED 레벨에서 핵심 알고리즘 최대 2개와 보조 알고리즘 최대 2개
        [[1, 2], [1, 2]], # EXPERT 레벨에서 핵심 알고리즘 최대 2개와 보조 알고리즘 최대 2개
    ]
    # 1 ~ 30 단계 -> 상위 개념 알고리즘만
    parent_concept = [
        None,
        []
    ]

    def get_grade(self, level):
        """
        BASIC = 1
        INTERMEDIATE = 2
        ADVANCED = 3
        EXPERT = 4
        """
        if not 1 <= level <= self.activation_level: raise ValueError("Level out of range")
        div = self.activation_level // 4 # 4개의 단계로 깔끔하게 나누기 위해
        return Grade((level - 1) // div + 1)

    def get_leaves_by_grade(self, grade):
        leaves = ALGORITHM_TREE.get_leaves()
        ans = []
        # BFS
        q = Queue()
        for leaf in leaves: q.put(leaf)

        while not q.empty():
            now = q.get()
            # print(now.name)
            if len(now.children) != 0:
                for child in now.children: q.put(child)
            elif now.grade == grade: ans.append(now)
        return ans

    def get_primary_algorithm(self, grade) -> AlgorithmNode:
        leaves = self.get_leaves_by_grade(grade)  # 레벨에 따라 가져옵니다.
        return random.choice(leaves)  # 리프 중 하나를 가져옵니다.

    def get_secondary_algorithm(self, primary_algorithm: str, cnt: int):
        l = COMPATIBILITY_MAP.get(primary_algorithm, None)
        if l is None or cnt == 0: return []
        return random.sample(list(l), k=cnt)

    def get_algorithm_list(self, grade: Grade):
        # 핵심 알고리즘 추출
        primary_range = self.algorithm_mixer[grade][0]
        primary_cnt = random.randint(primary_range[0], primary_range[1])
        primaries = []
        for i in range(primary_cnt):
            primaries.append(self.get_primary_algorithm(grade).name)

        # 지금 primaries에 str 형식의 이름들이 들어가 있음

        # 보조 알고리즘 추출
        secondary_range = self.algorithm_mixer[grade][1]
        secondary_cnt = random.randint(secondary_range[0], secondary_range[1])
        secondaries = []
        for primary in primaries:
            secondaries.extend(self.get_secondary_algorithm(primary, secondary_cnt))

        return primaries, secondaries

    @retry(
        max_attempts=5,
        backoff=3.0,
        exceptions=(GroqError,)
    )
    def __generate_design(self, draft):
        client = Groq(
            api_key=GROQ_API_KEY
        )
        response = client.chat.completions.create(
            model="openai/gpt-oss-120b",
            messages=[
                {
                    "role": "system",
                    "content": instruction
                },
                {
                    "role": "user",
                    "content": json.dumps(draft, ensure_ascii=False)
                }
            ],
            response_format={
                "type": "json_object"
            }
        )
        return json.loads(response.choices[0].message.content)

    def build(self, level):
        # 난이도 변환
        grade = self.get_grade(level)
        primary, secondary = self.get_algorithm_list(grade)

        dic = {
            "difficulty": level,
            "primary_algorithms": primary,
            "secondary_algorithms": secondary
        }
        return dic, self.__generate_design(dic)

if __name__ == '__main__':
    pass
    # from problem_theme import get_random_theme
    # from problem_generator.problem_story.story_generator_instruction_with_generator_plan import instruction as gen_instruction
    # from algorithm_planner_system_instruction import instruction
    # from config.env_config import GROQ_API_KEY
    # import json
    #
    #
    #
    # client = Groq(
    #     api_key=GROQ_API_KEY
    # )
    #
    # problem_seeder = ProblemSeeder()
    # build = problem_seeder.build(10)
    # print("----설계도 1차 초안----")
    #
    # print(build)
    # response = client.chat.completions.create(
    #     model="openai/gpt-oss-120b",
    #     messages=[
    #         {
    #             "role": "system",
    #             "content": instruction
    #         },
    #         {
    #             "role": "user",
    #             "content": json.dumps(build, ensure_ascii=False)
    #         }
    #     ],
    #     response_format={
    #         "type": "json_object"
    #     }
    # )
    #
    # print("------설계도 생성 완료----")
    # print(response.choices[0].message.content)
    # print("------스토리 생성중----")
    # data = json.loads(response.choices[0].message.content)
    # story_dict = {
    #     "difficulty": 10,
    #     "theme": get_random_theme(),
    #     "core_idea": data.get("core_idea"),
    #     "constraints": data.get("constraints")
    # }
    #
    # response = client.chat.completions.create(
    #     model="openai/gpt-oss-120b",
    #     messages=[
    #         {
    #             "role": "system",
    #             "content": gen_instruction
    #         },
    #         {
    #             "role": "user",
    #             "content": json.dumps(story_dict, ensure_ascii=False)
    #         }
    #     ],
    #     response_format={
    #         "type": "json_object"
    #     }
    # )
    # print("------스토리 생성 완료----")
    # print(response.choices[0].message.content)


