from sqlalchemy import (
    Column,
    BigInteger,
    String,
    Boolean,
    Numeric,
    ForeignKey,
    DateTime
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from backend.app.core.database import Base


class TransactionPrediction(Base):
    __tablename__ = "transaction_predictions"

    id = Column(
        BigInteger,
        primary_key=True,
        autoincrement=True
    )

    transaction_id = Column(
        BigInteger,
        ForeignKey("transactions.id"),
        nullable=False,
        unique=True,
        index=True
    )

    prediction = Column(
        String(20),
        nullable=False
    )

    is_fraud = Column(
        Boolean,
        nullable=False
    )

    fraud_probability = Column(
        Numeric(8, 7),
        nullable=False
    )

    threshold = Column(
        Numeric(4, 3),
        nullable=False
    )

    model_name = Column(
        String(100),
        nullable=False
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    transaction = relationship(
        "Transaction",
        back_populates="prediction"
    )
