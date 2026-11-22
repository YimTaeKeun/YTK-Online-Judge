import google.genai.types as genai_types
from enum import Enum

from config.env_config import GOOGLE_AI_API_KEY, GEMINI_MODEL_NAME

class AI(Enum):
    GEMINI = "gemini"

def send(
        system_instruction,
        contents: str,
        target_ai: AI = AI.GEMINI,
        api_key: str = GOOGLE_AI_API_KEY,
        model_name: str = GEMINI_MODEL_NAME,
        tools: list = None
):
    if target_ai == AI.GEMINI:
        return __send_to_gemini__(
            system_instruction,
            contents,
            model_name,
            api_key,
            tools
        )


def __send_to_gemini__(
        system_instruction: str,
        contents: str,
        model_name: str = GEMINI_MODEL_NAME,
        api_key: str = GOOGLE_AI_API_KEY,
        tools: list = None
):
    from google import genai
    client = genai.Client(api_key=api_key)
    response = client.models.generate_content(
        model=model_name,
        contents=contents,
        config=genai_types.GenerateContentConfig(
            system_instruction=system_instruction,
            temperature=2.0
            # tools=tools,
            # tool_config=genai_types.ToolConfig(
            #     function_calling_config=genai_types.FunctionCallingConfig(
            #         # 반드시 Function Calling 이용하도록 설정
            #         mode=genai_types.FunctionCallingConfigMode.ANY
            #     )
            # )
        )
    )
    return response