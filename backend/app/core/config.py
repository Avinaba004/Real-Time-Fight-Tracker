from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    OPENSKY_USERNAME: str = ""
    OPENSKY_PASSWORD: str = ""
    BACKEND_HOST: str = "127.0.0.1"
    BACKEND_PORT: int = 8000
    PROJECT_NAME: str = "SkyWatch Live API"
    VERSION: str = "v1"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

settings = Settings()
