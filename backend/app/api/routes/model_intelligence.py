
from fastapi import APIRouter

from backend.app.services.feature_importance_service import (
    get_feature_importance
)


router = APIRouter(
    prefix="/model-intelligence",
    tags=["Model Intelligence"]
)


@router.get("/feature-importance")
def feature_importance():
    """
    Return feature importance from the saved FraudGuard model.
    """

    return get_feature_importance()
