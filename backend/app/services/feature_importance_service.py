
from backend.app.services.model_loader import (
    model,
    preprocessor,
    model_name
)


def get_feature_importance():
    """
    Retrieve, label and rank feature importance
    from the saved FraudGuard Random Forest model.
    """

    # 1. Retrieve transformed feature names
    feature_names = preprocessor.get_feature_names_out()

    # 2. Retrieve feature importance values
    importance_values = model.feature_importances_

    # 3. Validate that both arrays match
    if len(feature_names) != len(importance_values):
        raise ValueError(
            "Feature names and importance values do not match."
        )

    # 4. Convert technical feature names into readable labels
    feature_labels = {
        "num__step": "Transaction Step",
        "num__amount": "Transaction Amount",
        "num__oldbalanceOrg": "Origin Balance Before Transaction",
        "num__oldbalanceDest": "Destination Balance Before Transaction",
        "num__origin_balance_utilisation": "Origin Balance Utilisation",
        "num__destination_balance_utilisation": "Destination Balance Utilisation",
        "num__recipient_previous_transaction_count": "Recipient Previous Transaction Count",
        "num__recipient_previous_total_amount": "Recipient Previous Total Amount",
        "num__recipient_current_amount_to_historical_average_ratio": "Recipient Amount to Historical Average",
        "num__recipient_steps_since_last_transaction": "Steps Since Recipient Last Transaction",
        "num__recipient_transactions_in_previous_5_steps": "Recipient Transactions in Previous 5 Steps",
        "num__recipient_previous_maximum_amount": "Recipient Previous Maximum Amount",
        "num__recipient_current_amount_to_previous_maximum_ratio": "Recipient Amount to Previous Maximum",
        "num__missingindicator_origin_balance_utilisation": "Origin Balance Utilisation Missing Indicator",
        "num__missingindicator_destination_balance_utilisation": "Destination Balance Utilisation Missing Indicator",
        "num__missingindicator_recipient_current_amount_to_historical_average_ratio": "Recipient Historical Average Missing Indicator",
        "num__missingindicator_recipient_steps_since_last_transaction": "Recipient Previous Activity Missing Indicator",
        "num__missingindicator_recipient_previous_maximum_amount": "Recipient Previous Maximum Missing Indicator",
        "num__missingindicator_recipient_current_amount_to_previous_maximum_ratio": "Recipient Maximum Ratio Missing Indicator",
        "cat__type_CASH_IN": "Transaction Type: CASH IN",
        "cat__type_CASH_OUT": "Transaction Type: CASH OUT",
        "cat__type_DEBIT": "Transaction Type: DEBIT",
        "cat__type_PAYMENT": "Transaction Type: PAYMENT",
        "cat__type_TRANSFER": "Transaction Type: TRANSFER"
    }

    # 5. Match feature names with their importance values
    features = []

    for name, importance in zip(feature_names, importance_values):
        feature_name = str(name)

        features.append({
            "feature": feature_labels.get(
                feature_name,
                feature_name
            ),
            "importance": round(float(importance), 6),
            "importance_percentage": round(
                float(importance) * 100, 4
            )
        })

    # 6. Sort from highest to lowest importance
    features.sort(
        key=lambda item: item["importance"],
        reverse=True
    )

    # 7. Return the results
    return {
        "model_name": model_name,
        "total_features": len(features),
        "feature_importance": features
    }
