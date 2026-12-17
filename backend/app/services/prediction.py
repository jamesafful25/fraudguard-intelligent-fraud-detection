
import pandas as pd

from backend.app.services.model_loader import (
    model,
    preprocessor,
    input_features,
    threshold,
    model_name
)


def predict_transaction_fraud(features: dict) -> dict:
    """
    Predict whether a transaction is fraudulent.

    Args:
        features: Dictionary containing the 14 engineered features.

    Returns:
        Dictionary containing the fraud prediction and probability.
    """

    # 1. Check that all required model features are available
    missing_features = [
        feature
        for feature in input_features
        if feature not in features
    ]

    if missing_features:
        raise ValueError(
            f"Missing required features: {missing_features}"
        )

    # 2. Arrange features in the exact training order
    input_data = pd.DataFrame(
        [features],
        columns=input_features
    )

    # 3. Apply the fitted preprocessing pipeline
    processed_data = preprocessor.transform(input_data)

    # 4. Calculate the fraud probability
    fraud_class_index = list(model.classes_).index(1)

    fraud_probability = float(
        model.predict_proba(processed_data)[0][fraud_class_index]
    )

    # 5. Apply the classification threshold
    is_fraud = fraud_probability >= threshold

    # 6. Return the prediction result
    return {
        "prediction": "FRAUD" if is_fraud else "LEGITIMATE",
        "is_fraud": is_fraud,
        "fraud_probability": fraud_probability,
        "threshold": threshold,
        "model_name": model_name
    }
