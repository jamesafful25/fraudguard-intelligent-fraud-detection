

from fastapi import APIRouter, Depends
from sqlalchemy import func, case
from sqlalchemy.orm import Session

from backend.app.core.database import get_db
from backend.app.models.transaction import Transaction
from backend.app.models.transaction_prediction import TransactionPrediction


router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard Statistics"]
)


@router.get("/statistics")
def get_dashboard_statistics(
    db: Session = Depends(get_db)
):
    """
    Calculate key FraudGuard dashboard statistics.
    """

    # 1. Total transaction count and value
    transaction_stats = db.query(
        func.count(Transaction.id),
        func.coalesce(func.sum(Transaction.amount), 0),
        func.coalesce(func.avg(Transaction.amount), 0)
    ).one()

    total_transactions = transaction_stats[0] or 0
    total_transaction_value = float(transaction_stats[1])
    average_transaction_value = float(transaction_stats[2])

    # 2. Prediction statistics
    prediction_stats = db.query(
        func.count(TransactionPrediction.id),
        func.coalesce(
            func.sum(
                case(
                    (TransactionPrediction.is_fraud.is_(True), 1),
                    else_=0
                )
            ),
            0
        )
    ).one()

    classified_transactions = prediction_stats[0] or 0
    fraudulent_transactions = int(prediction_stats[1])

    legitimate_transactions = (
        classified_transactions - fraudulent_transactions
    )

    # 3. Unclassified transactions
    unclassified_transactions = (
        total_transactions - classified_transactions
    )

    # 4. Fraud rate
    fraud_rate = (
        fraudulent_transactions / classified_transactions * 100
        if classified_transactions > 0
        else 0.0
    )

    # 5. Total value of fraudulent transactions
    fraudulent_value = db.query(
        func.coalesce(func.sum(Transaction.amount), 0)
    ).join(
        TransactionPrediction,
        Transaction.id == TransactionPrediction.transaction_id
    ).filter(
        TransactionPrediction.is_fraud.is_(True)
    ).scalar()

    return {
        "total_transactions": total_transactions,
        "classified_transactions": classified_transactions,
        "fraudulent_transactions": fraudulent_transactions,
        "legitimate_transactions": legitimate_transactions,
        "unclassified_transactions": unclassified_transactions,
        "fraud_rate": round(fraud_rate, 2),
        "total_transaction_value": total_transaction_value,
        "average_transaction_value": round(
            average_transaction_value, 2
        ),
        "fraudulent_transaction_value": float(fraudulent_value)
    }


@router.get("/transaction-trends")
def get_transaction_trends(
    db: Session = Depends(get_db)
):
    """
    Analyse transaction volume by dataset time step.
    Includes legitimate, fraudulent and unclassified transactions.
    """

    # 1. Group all transactions by step.
    # LEFT OUTER JOIN retains transactions without predictions.
    results = db.query(
        Transaction.step.label("step"),

        func.count(
            Transaction.id
        ).label("total_transactions"),

        func.coalesce(
            func.sum(
                case(
                    (TransactionPrediction.is_fraud.is_(False), 1),
                    else_=0
                )
            ),
            0
        ).label("legitimate_transactions"),

        func.coalesce(
            func.sum(
                case(
                    (TransactionPrediction.is_fraud.is_(True), 1),
                    else_=0
                )
            ),
            0
        ).label("fraudulent_transactions"),

        func.coalesce(
            func.sum(
                case(
                    (TransactionPrediction.id.is_(None), 1),
                    else_=0
                )
            ),
            0
        ).label("unclassified_transactions")

    ).outerjoin(
        TransactionPrediction,
        Transaction.id == TransactionPrediction.transaction_id
    ).group_by(
        Transaction.step
    ).order_by(
        Transaction.step.asc()
    ).all()

    # 2. Format the results for the frontend.
    trends = []

    for row in results:
        trends.append({
            "step": row.step,
            "total_transactions": int(row.total_transactions or 0),
            "legitimate_transactions": int(
                row.legitimate_transactions or 0
            ),
            "fraudulent_transactions": int(
                row.fraudulent_transactions or 0
            ),
            "unclassified_transactions": int(
                row.unclassified_transactions or 0
            )
        })

    # 3. Return the trend data.
    return {
        "trends": trends,
        "total_time_steps": len(trends)
    }
