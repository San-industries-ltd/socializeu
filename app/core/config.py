from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    MONGO_URI: str
    MONGO_DB: str = "fastapi_auth"
    JWT_SECRET: str
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 1 day default
    
    # Backblaze B2 Storage Configuration
    BACKBLAZE_KEY_ID: str
    BACKBLAZE_APP_KEY: str
    BACKBLAZE_BUCKET_NAME: str = "socializeu"
    BACKBLAZE_FOLDER_PATH: str = "carparking"

    class Config:
        env_file = ".env"


settings = Settings()  # type: ignore[call-arg]
