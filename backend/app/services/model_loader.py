
from pathlib import Path
import joblib


# Locate the project root directory
PROJECT_ROOT = Path(__file__).resolve().parents[3]

# Locate the saved model artifact
MODEL_PATH = (
    PROJECT_ROOT
    / "models"
    / "fraudguard_random_forest.joblib"
)


# Load the model artifact
if not MODEL_PATH.exists():
    raise FileNotFoundError(
        f"FraudGuard model not found: {MODEL_PATH}"
    )

MODEL_ARTIFACT = joblib.load(MODEL_PATH)


# Retrieve the individual components
model = MODEL_ARTIFACT["model"]
preprocessor = MODEL_ARTIFACT["preprocessor"]
input_features = MODEL_ARTIFACT["input_features"]
threshold = MODEL_ARTIFACT["threshold"]
model_name = MODEL_ARTIFACT["model_name"]
test_metrics = MODEL_ARTIFACT["test_metrics"]
