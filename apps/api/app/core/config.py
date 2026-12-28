"""Typed application settings loaded from environment variables."""

from functools import lru_cache
from pathlib import Path
from typing import Literal

from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Runtime settings; local defaults allow the API to start without PostgreSQL."""

    model_config = SettingsConfigDict(
        env_file=Path(__file__).resolve().parents[2] / ".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    app_name: str = "Fashion SaaS API"
    environment: Literal["local", "development", "test", "staging", "production"] = "local"
    database_url: str = (
        "postgresql+psycopg://fashion_saas:fashion_saas_local@localhost:5432/fashion_saas"
    )
    secret_key: SecretStr = SecretStr("local-only-change-before-deploy-secret-key")
    jwt_secret_key: SecretStr = SecretStr("local-only-change-before-deploy-jwt-secret")
    frontend_url: str = "http://localhost:3000"
    cors_origins: str = "http://localhost:3000"

    @property
    def allowed_origins(self) -> list[str]:
        """Return comma-separated CORS origins without empty entries."""
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """Return a cached settings instance for the current process."""
    return Settings()
