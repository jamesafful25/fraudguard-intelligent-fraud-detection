
from sqlalchemy import Column, BigInteger, Integer, String, Numeric, DateTime, Index
from sqlalchemy.sql import func

from backend.app.core.database import Base
from sqlalchemy.orm import relationship


class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(BigInteger, primary_key=True, index=True, autoincrement=True)

    step = Column(Integer, nullable=False)

    transaction_type = Column(String(20), nullable=False)

    amount = Column(Numeric(20, 2), nullable=False)

    origin_account = Column(String(50), nullable=False)

    destination_account = Column(String(50), nullable=False)

    old_balance_origin = Column(Numeric(20, 2), nullable=False)

    old_balance_destination = Column(Numeric(20, 2), nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    prediction = relationship(
    "TransactionPrediction",
    back_populates="transaction",
    uselist=False,
    cascade="all, delete-orphan"
)

    __table_args__ = (
        Index(
            "idx_recipient_step",
            "destination_account",
            "step"
        ),
    )
