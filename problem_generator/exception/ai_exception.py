class AIResponseError(Exception):
    """AI 응답에 문제가 발생한 경우"""
    pass


class AIJSONParseError(AIResponseError):
    """AI 응답 JSON 파싱 실패"""
    pass


class AIEmptyResponseError(AIResponseError):
    """AI 빈 응답"""
    pass


class AICodeSyntaxError(AIResponseError):
    """AI 생성 코드 문법 오류"""
    pass


class AIValidationError(AIResponseError):
    """AI 응답의 논리적 검증 실패"""
    pass