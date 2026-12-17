
from datetime import date, datetime, time, timedelta
from math import ceil
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import func, case
from sqlalchemy.orm import Session, joinedload

from backend.app.core.database import get_db
from backend.app.models.transaction import Transaction
from backend.app.models.transaction_prediction import TransactionPrediction
from backend.app.schemas.transaction import TransactionHistoryResponse


router = APIRouter(
    prefix="/transactions",
    tags=["Transaction History"]
)


def build_transaction_query(
    db: Session,
    transaction_id: Optional[int] = None,
    fraud_status: Optional[str] = None,
    transaction_type: Optional[str] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None
):
    """
    Build a reusable transaction query using the selected filters.
    """

    if (
        start_date is not None
        and end_date is not None
        and start_date > end_date
    ):
        raise HTTPException(
            status_code=422,
            detail="Start date cannot be later than end date."
        )

    query = db.query(Transaction)

    if transaction_id is not None:
        query = query.filter(
            Transaction.id == transaction_id
        )

    if fraud_status is not None:
        query = (
            query
            .join(TransactionPrediction)
            .filter(
                TransactionPrediction.is_fraud
                == (fraud_status == "FRAUD")
            )
        )

    if transaction_type is not None:
        query = query.filter(
            Transaction.transaction_type == transaction_type
        )

    if start_date is not None:
        start_datetime = datetime.combine(
            start_date,
            time.min
        )

        query = query.filter(
            Transaction.created_at >= start_datetime
        )

    if end_date is not None:
        end_datetime = datetime.combine(
            end_date + timedelta(days=1),
            time.min
        )

        query = query.filter(
            Transaction.created_at < end_datetime
        )

    return query


@router.get("/", response_model=TransactionHistoryResponse)
def get_transaction_history(
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    transaction_id: Optional[int] = Query(None, ge=1),
    fraud_status: Optional[str] = Query(
        None,
        pattern="^(FRAUD|LEGITIMATE)$"
    ),
    transaction_type: Optional[str] = Query(
        None,
        pattern="^(TRANSFER|CASH_OUT|CASH_IN|DEBIT|PAYMENT)$"
    ),
    start_date: Optional[date] = Query(None),
    end_date: Optional[date] = Query(None),
    db: Session = Depends(get_db)
):
    """
    Retrieve transaction history with filtering and pagination.
    """

    query = build_transaction_query(
        db=db,
        transaction_id=transaction_id,
        fraud_status=fraud_status,
        transaction_type=transaction_type,
        start_date=start_date,
        end_date=end_date
    )

    total = query.count()

    total_pages = ceil(total / page_size) if total > 0 else 0
    offset = (page - 1) * page_size

    transactions = (
        query
        .options(joinedload(Transaction.prediction))
        .order_by(
            Transaction.created_at.desc(),
            Transaction.id.desc()
        )
        .offset(offset)
        .limit(page_size)
        .all()
    )

    return {
        "items": transactions,
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": total_pages
    }


@router.get("/fraud-statistics")
def get_fraud_statistics(
    transaction_id: Optional[int] = Query(None, ge=1),
    fraud_status: Optional[str] = Query(
        "FRAUD",
        pattern="^(FRAUD|LEGITIMATE)$"
    ),
    transaction_type: Optional[str] = Query(
        None,
        pattern="^(TRANSFER|CASH_OUT|CASH_IN|DEBIT|PAYMENT)$"
    ),
    start_date: Optional[date] = Query(None),
    end_date: Optional[date] = Query(None),
    db: Session = Depends(get_db)
):
    """
    Retrieve overall fraud statistics using the selected filters.
    """

    query = build_transaction_query(
        db=db,
        transaction_id=transaction_id,
        fraud_status=fraud_status,
        transaction_type=transaction_type,
        start_date=start_date,
        end_date=end_date
    )

    statistics = (
        query
        .with_entities(
            func.count(TransactionPrediction.id).label("total_fraud_alerts"),

            func.sum(
                case(
                    (
                        TransactionPrediction.fraud_probability >= 0.40,
                        1
                    ),
                    else_=0
                )
            ).label("high_risk"),

            func.sum(
                case(
                    (
                        (
                            TransactionPrediction.fraud_probability >= 0.20
                        ) & (
                            TransactionPrediction.fraud_probability < 0.40
                        ),
                        1
                    ),
                    else_=0
                )
            ).label("moderate_risk"),

            func.sum(
                case(
                    (
                        TransactionPrediction.fraud_probability < 0.20,
                        1
                    ),
                    else_=0
                )
            ).label("low_risk")
        )
        .one()
    )

    return {
        "total_fraud_alerts": statistics.total_fraud_alerts or 0,
        "high_risk": statistics.high_risk or 0,
        "moderate_risk": statistics.moderate_risk or 0,
        "low_risk": statistics.low_risk or 0
    }


@router.get("/statistics")
def get_transaction_statistics(
    transaction_id: Optional[int] = Query(None, ge=1),
    fraud_status: Optional[str] = Query(
        None,
        pattern="^(FRAUD|LEGITIMATE)$"
    ),
    transaction_type: Optional[str] = Query(
        None,
        pattern="^(TRANSFER|CASH_OUT|CASH_IN|DEBIT|PAYMENT)$"
    ),
    start_date: Optional[date] = Query(None),
    end_date: Optional[date] = Query(None),
    db: Session = Depends(get_db)
):
    """
    Retrieve transaction classification statistics using the selected filters.
    Includes unclassified transactions when no classification filter is applied.
    """

    filtered_transaction_ids = (
        build_transaction_query(
            db=db,
            transaction_id=transaction_id,
            fraud_status=fraud_status,
            transaction_type=transaction_type,
            start_date=start_date,
            end_date=end_date
        )
        .with_entities(Transaction.id)
        .subquery()
    )

    statistics = (
        db.query(
            func.count(Transaction.id).label("total_transactions"),

            func.sum(
                case(
                    (TransactionPrediction.is_fraud.is_(True), 1),
                    else_=0
                )
            ).label("fraudulent_transactions"),

            func.sum(
                case(
                    (TransactionPrediction.is_fraud.is_(False), 1),
                    else_=0
                )
            ).label("legitimate_transactions"),

            func.sum(
                case(
                    (TransactionPrediction.id.is_(None), 1),
                    else_=0
                )
            ).label("unclassified_transactions")
        )
        .outerjoin(
            TransactionPrediction,
            Transaction.id == TransactionPrediction.transaction_id
        )
        .filter(
            Transaction.id.in_(filtered_transaction_ids)
        )
        .one()
    )

    return {
        "total_transactions": statistics.total_transactions or 0,
        "fraudulent_transactions": statistics.fraudulent_transactions or 0,
        "legitimate_transactions": statistics.legitimate_transactions or 0,
        "unclassified_transactions": statistics.unclassified_transactions or 0
    }
