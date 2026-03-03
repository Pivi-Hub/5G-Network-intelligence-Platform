import pandas as pd
import joblib
import os
from collections import Counter
from xgboost import XGBClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report, roc_auc_score
from sklearn.ensemble import IsolationForest

# --------------------------------------------------
# Setup Paths
# --------------------------------------------------

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DATA_PATH = os.path.join(BASE_DIR, "data", "drive_test_data.csv")
MODEL_DIR = os.path.join(BASE_DIR, "app", "models")

CALL_DROP_MODEL_PATH = os.path.join(MODEL_DIR, "call_drop_model.pkl")
ANOMALY_MODEL_PATH = os.path.join(MODEL_DIR, "anomaly_model.pkl")

os.makedirs(MODEL_DIR, exist_ok=True)

# --------------------------------------------------
# Load Dataset
# --------------------------------------------------

print("Loading dataset...")
data = pd.read_csv(DATA_PATH)

features = ["RSRP", "SINR", "RSRQ", "throughput_dl", "latency", "speed"]

X = data[features]
y = data["call_drop"]

# --------------------------------------------------
# Check Class Distribution
# --------------------------------------------------

print("\nClass Distribution:")
counter = Counter(y)
print(counter)

if counter[1] == 0:
    raise ValueError("No positive class (call_drop=1) found in dataset!")

scale_pos_weight = counter[0] / counter[1]
print(f"Computed scale_pos_weight: {scale_pos_weight:.2f}")

# --------------------------------------------------
# Train Call Drop Prediction Model
# --------------------------------------------------

print("\nTraining Improved XGBoost Call Drop Model...")

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

call_drop_model = XGBClassifier(
    n_estimators=300,
    max_depth=5,
    learning_rate=0.08,
    subsample=0.8,
    colsample_bytree=0.8,
    scale_pos_weight=scale_pos_weight,
    eval_metric="logloss",
    random_state=42
)

call_drop_model.fit(X_train, y_train)

# --------------------------------------------------
# Evaluation
# --------------------------------------------------

y_pred = call_drop_model.predict(X_test)
y_prob = call_drop_model.predict_proba(X_test)[:, 1]

accuracy = accuracy_score(y_test, y_pred)
roc_auc = roc_auc_score(y_test, y_prob)

print(f"\nCall Drop Model Accuracy: {accuracy:.4f}")
print(f"ROC-AUC Score: {roc_auc:.4f}")

print("\nClassification Report:")
print(classification_report(y_test, y_pred))

# --------------------------------------------------
# Save Call Drop Model
# --------------------------------------------------

joblib.dump(call_drop_model, CALL_DROP_MODEL_PATH)
print(f"\nCall Drop Model saved at: {CALL_DROP_MODEL_PATH}")

# --------------------------------------------------
# Train Anomaly Detection Model
# --------------------------------------------------

print("\nTraining Isolation Forest for Anomaly Detection...")

anomaly_model = IsolationForest(
    n_estimators=200,
    contamination=0.05,
    random_state=42
)

anomaly_model.fit(X)

joblib.dump(anomaly_model, ANOMALY_MODEL_PATH)

print(f"Anomaly Model saved at: {ANOMALY_MODEL_PATH}")

print("\n✅ All models trained successfully!")