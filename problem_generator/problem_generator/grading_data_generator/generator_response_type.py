from pydantic import BaseModel, ConfigDict

class GeneratorResponse(BaseModel):
    model_config = ConfigDict(extra="forbid") # 정의되지 않은 필드가 들어오면 에러발생

    example_generator_code: str
    grading_generator_code: str