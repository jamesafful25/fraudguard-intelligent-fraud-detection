
from sqlalchemy import func
from sqlalchemy.orm import Session

from backend.app.models.transaction import Transaction
from backend.app.schemas.transaction import TransactionInput


def build_transaction_features(
    transaction: TransactionInput,
    db: Session
) -> dict:
    """
    Calculate the 14 predictive features required by the
    FraudGuard Random Forest model.

    Historical features use only transactions recorded at
    steps earlier than the incoming transaction's step.
    """

    # --------------------------------------------------
    # 1. Extract incoming transaction information
    # --------------------------------------------------

    amount = transaction.amount
    current_step = transaction.step
    recipient = transaction.nameDest

    missing_value = float("nan")

    # --------------------------------------------------
    # 2. Calculate balance utilisation features
    # --------------------------------------------------

    if transaction.oldbalanceOrg > 0:
        origin_utilisation = (
            amount / transaction.oldbalanceOrg
        )
    else:
        origin_utilisation = missing_value

    if transaction.oldbalanceDest > 0:
        destination_utilisation = (
            amount / transaction.oldbalanceDest
        )
    else:
        destination_utilisation = missing_value

    # --------------------------------------------------
    # 3. Retrieve recipient's historical activity
    # --------------------------------------------------

    recipient_history = (
        db.query(
            Transaction.step,
            func.count(Transaction.id).label("transaction_count"),
            func.sum(Transaction.amount).label("total_amount"),
            func.max(Transaction.amount).label("maximum_amount")
        )
        .filter(
            Transaction.destination_account == recipient,
            Transaction.step < current_step
        )
        .group_by(Transaction.step)
        .order_by(Transaction.step.desc())
        .all()
    )

    # --------------------------------------------------
    # 4. Calculate overall historical statistics
    # --------------------------------------------------

    previous_transaction_count = sum(
        row.transaction_count for row in recipient_history
    )

    previous_total_amount = sum(
        float(row.total_amount) for row in recipient_history
    )

    if recipient_history:
        previous_maximum_amount = max(
            float(row.maximum_amount)
            for row in recipient_history
        )

        previous_step = recipient_history[0].step

        steps_since_last_transaction = (
            current_step - previous_step
        )
    else:
        previous_maximum_amount = missing_value
        steps_since_last_transaction = missing_value

    # --------------------------------------------------
    # 5. Calculate historical average and amount ratios
    # --------------------------------------------------

    if previous_transaction_count > 0:
        previous_average_amount = (
            previous_total_amount / previous_transaction_count
        )
    else:
        previous_average_amount = missing_value

    if previous_average_amount > 0:
        amount_to_historical_average_ratio = (
            amount / previous_average_amount
        )
    else:
        amount_to_historical_average_ratio = missing_value

    if previous_transaction_count > 0 and previous_maximum_amount > 0:
        amount_to_previous_maximum_ratio = (
            amount / previous_maximum_amount
        )
    else:
        amount_to_previous_maximum_ratio = missing_value

    # --------------------------------------------------
    # 6. Calculate activity across five previous active steps
    # --------------------------------------------------

    previous_five_step_transactions = sum(
        row.transaction_count
        for row in recipient_history[:5]
    )

    # --------------------------------------------------
    # 7. Assemble the exact 14 model input features
    # --------------------------------------------------

    features = {
        "step": current_step,
        "type": transaction.type,
        "amount": amount,
        "oldbalanceOrg": transaction.oldbalanceOrg,
        "oldbalanceDest": transaction.oldbalanceDest,
        "origin_balance_utilisation": origin_utilisation,
        "destination_balance_utilisation": destination_utilisation,
        "recipient_previous_transaction_count": previous_transaction_count,
        "recipient_previous_total_amount": previous_total_amount,
        "recipient_current_amount_to_historical_average_ratio":
            amount_to_historical_average_ratio,
        "recipient_steps_since_last_transaction":
            steps_since_last_transaction,
        "recipient_transactions_in_previous_5_steps":
            previous_five_step_transactions,
        "recipient_previous_maximum_amount":
            previous_maximum_amount,
        "recipient_current_amount_to_previous_maximum_ratio":
            amount_to_previous_maximum_ratio
    }

    return features
