"""
 ai로 생성된 문제를 가독성 좋게 코드 짜기 위한 DTO 클래스
"""

class Limits:
    memory: int
    time: float
    input_limit: str
    etc_limit: str

    def __init__(self, memory, time, input_limit, etc_limit):
        self.memory = memory
        self.time = time
        self.input_limit = input_limit
        self.etc_limit = etc_limit

class GeneratedProblem:
    title: str
    content: str
    input_description: str
    output_description: str
    limits: Limits
    input_ex: str
    output_ex: str
    code: str
    # generator: str

    def __init__(self, json_data: dict):
        self.title = json_data['title']
        self.content = json_data['content']
        self.input_description = json_data['input_description']
        self.output_description = json_data['output_description']
        self.limits = Limits(
            int(json_data['limits']['memory']),
            float(json_data['limits']['time']),
            json_data['limits']['input_limit'],
            json_data['limits']['etc_limit']
        )
        self.input_ex = json_data['input_ex']
        self.output_ex = json_data['output_ex']
        self.code = json_data['code']
        # self.generator = json_data['generator']

        self.generation_plan = json_data['generation_plan']
        self.difficulty = json_data['difficulty']
        self.algorithm_tags = json_data['algorithm_tags']

