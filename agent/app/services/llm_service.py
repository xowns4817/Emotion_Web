from langchain_google_genai import ChatGoogleGenerativeAI
from app.config import GEMINI_API_KEY, GEMINI_MODEL

_llm = None


def get_llm() -> ChatGoogleGenerativeAI:
    global _llm
    if _llm is None:
        _llm = ChatGoogleGenerativeAI(
            model=GEMINI_MODEL,
            google_api_key=GEMINI_API_KEY,
            temperature=0.7,
        )
    return _llm
