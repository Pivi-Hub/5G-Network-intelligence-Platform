from fastapi import APIRouter
from app.services.model_service import predict_call_drop, summary_stats
import pandas as pd
import numpy as np
import joblib
import shap
import os

router = APIRouter()

# Base directory
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DATA_PATH = os.path.join(BASE_DIR, "data", "drive_test_data.csv")
MODEL_PATH = os.path.join(BASE_DIR, "app", "models", "call_drop_model.pkl")
ANOMALY_MODEL_PATH = os.path.join(BASE_DIR, "app", "models", "anomaly_model.pkl")


# ----------------------------
# Home
# ----------------------------
@router.get("/")
def home():
    return {"message": "5G Network Intelligence Suite Running"}


# ----------------------------
# Prediction Endpoint
# ----------------------------
@router.get("/predict")
def predict(
    RSRP: float,
    SINR: float,
    RSRQ: float,
    throughput_dl: float,
    latency: float,
    speed: float,
):
    return predict_call_drop(RSRP, SINR, RSRQ, throughput_dl, latency, speed)


# ----------------------------
# Summary KPI Endpoint
# ----------------------------
@router.get("/summary")
def summary():
    return summary_stats()


# ----------------------------
# Heatmap Endpoint
# ----------------------------
@router.get("/heatmap")
def heatmap_data():
    df = pd.read_csv(DATA_PATH)

    # Generate demo geo coordinates around Mumbai
    df["lat"] = 19.0760 + np.random.uniform(-0.1, 0.1, len(df))
    df["lon"] = 72.8777 + np.random.uniform(-0.1, 0.1, len(df))

    return df[["lat", "lon", "RSRP", "SINR"]].to_dict(orient="records")


# ----------------------------
# Anomaly Detection Endpoint
# ----------------------------
@router.get("/anomaly")
def detect_anomaly():
    df = pd.read_csv(DATA_PATH)

    model = joblib.load(ANOMALY_MODEL_PATH)

    features = df[
        ["RSRP", "SINR", "RSRQ", "throughput_dl", "latency", "speed"]
    ]

    preds = model.predict(features)

    df["anomaly"] = preds

    anomaly_count = len(df[df["anomaly"] == -1])

    return {
        "total_samples": len(df),
        "anomalies_detected": anomaly_count,
    }


# ----------------------------
# Explainability (SHAP)
# ----------------------------
@router.get("/explain")
def explain_model():
    model = joblib.load(MODEL_PATH)
    df = pd.read_csv(DATA_PATH)

    X = df[
        ["RSRP", "SINR", "RSRQ", "throughput_dl", "latency", "speed"]
    ]

    explainer = shap.Explainer(model)
    shap_values = explainer(X)

    feature_importance = abs(shap_values.values).mean(axis=0)

    return dict(zip(X.columns, feature_importance.tolist()))