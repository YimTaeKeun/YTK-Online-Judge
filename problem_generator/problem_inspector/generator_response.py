
class GeneratorResponse:
    generator_id: int
    description: str
    case_count: int
    code: str

    def __init__(self, response: dict):
        self.generator_id = response['generator_id']
        self.description = response['description']
        self.case_count = response['case_count']
        self.code = response['code']

    def __str__(self):
        return f"""
                    generator_id: {self.generator_id}
                    description: {self.description}
                    case_count: {self.case_count}
                    code: {self.code}
                """