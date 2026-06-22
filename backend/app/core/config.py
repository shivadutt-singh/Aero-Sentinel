from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "Aero-Sentinel API"
    VERSION: str = "1.0.0"
    FRONTEND_URL: str = "http://localhost:5173"
    
    # AI Engine Keys
    NVIDIA_API_KEY: str = ""
    OPENROUTER_API_KEY: str = ""
    NVIDIA_MODEL: str = "meta/llama-3.1-8b-instruct"
    OPENROUTER_MODEL: str = "meta-llama/llama-3.1-8b-instruct:free"
    NVIDIA_BASE_URL: str = "https://integrate.api.nvidia.com/v1"
    OPENROUTER_BASE_URL: str = "https://openrouter.ai/api/v1"
    
    # Twilio Action Layer Keys (Ye miss ho gaya tha)
    TWILIO_ACCOUNT_SID: str = ""
    TWILIO_AUTH_TOKEN: str = ""
    TWILIO_FROM_NUMBER: str = ""
    ALERT_TARGET_NUMBER: str = ""

    class Config:
        env_file = ".env"
        extra = "ignore"  # Ye line extra variables ko error phenkne se rokegi

settings = Settings()