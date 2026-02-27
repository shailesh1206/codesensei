from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "CodeSensei AI Classroom Service"
    API_V1_STR: str = "/api/v1"
    
    # Needs to match main project's Postgres connection
    DATABASE_URL: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/codesensei"
    
    OPENAI_API_KEY: str = ""

    class Config:
        env_file = ".env"

settings = Settings()
