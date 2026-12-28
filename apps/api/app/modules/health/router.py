"""Process health endpoint."""

from typing import Literal

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(tags=["health"])


class HealthResponse(BaseModel):
    status: Literal["ok"]
    service: str


@router.get("/health", response_model=HealthResponse, summary="API health")
def health_check() -> HealthResponse:
    """Report that the API process responds; database readiness is separate."""
    return HealthResponse(status="ok", service="fashion-saas-api")
