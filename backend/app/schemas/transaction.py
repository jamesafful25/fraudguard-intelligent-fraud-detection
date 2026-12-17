

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field, ConfigDict


class TransactionInput(BaseModel):
    step: int = Field(..., ge=1)
    type: str
    amount: float = Field(..., gt=0)
    nameOrig: str
    oldbalanceOrg: float = Field(..., ge=0)
    nameDest: str
    oldbalanceDest: float = Field(..., ge=0)


class PredictionResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    prediction: str
    is_fraud: bool
    fraud_probability: float
    threshold: float
    model_name: str
    created_at: Optional[datetime] = None


class TransactionHistoryItem(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    step: int
    transaction_type: str
    amount: float
    origin_account: str
    destination_account: str
    old_balance_origin: float
    old_balance_destination: float
    created_at: Optional[datetime] = None

    prediction: Optional[PredictionResponse] = None


class TransactionHistoryResponse(BaseModel):
    items: list[TransactionHistoryItem]
    total: int
    page: int
    page_size: int
    total_pages: int
