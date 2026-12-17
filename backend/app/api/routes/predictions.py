

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from backend.app.core.database import get_db
from backend.app.models.transaction import Transaction
from backend.app.models.transaction_prediction import TransactionPrediction
from backend.app.schemas.transaction import TransactionInput
from backend.app.services.feature_engineering import (
    build_transaction_features
)
from backend.app.services.prediction import (
    predict_transaction_fraud
)


router = APIRouter(
    prefix="/predict",
    tags=["Fraud Prediction"]
)


@router.post("/")
def predict_transaction(
    transaction: TransactionInput,
    db: Session = Depends(get_db)
):
    """
    Analyse a transaction, predict fraud risk,
    and save both the transaction and prediction.
    """

    try:
        # 1. Generate predictive features
        features = build_transaction_features(
            transaction,
            db
        )

        # 2. Predict fraud
        prediction = predict_transaction_fraud(features)

        # 3. Create the transaction record
        db_transaction = Transaction(
            step=transaction.step,
            transaction_type=transaction.type,
            amount=transaction.amount,
            origin_account=transaction.nameOrig,
            destination_account=transaction.nameDest,
            old_balance_origin=transaction.oldbalanceOrg,
            old_balance_destination=transaction.oldbalanceDest
        )

        db.add(db_transaction)

        # 4. Obtain the transaction ID without committing
        db.flush()

        # 5. Create the associated prediction record
        db_prediction = TransactionPrediction(
            transaction_id=db_transaction.id,
            prediction=prediction["prediction"],
            is_fraud=prediction["is_fraud"],
            fraud_probability=prediction["fraud_probability"],
            threshold=prediction["threshold"],
            model_name=prediction["model_name"]
        )

        db.add(db_prediction)

        # 6. Commit both records together
        db.commit()

        # 7. Refresh the transaction record
        db.refresh(db_transaction)

        # 8. Return the prediction result
        return {
            "transaction_id": db_transaction.id,
            "transaction_step": transaction.step,
            **prediction
        }

    except Exception as error:
        db.rollback()

        raise HTTPException(
            status_code=500,
            detail=f"Transaction prediction failed: {str(error)}"
        )
