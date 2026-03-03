import pandas as pd
import joblib
import os

# ===============================
# BASE PATHS
# ===============================
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

DATA_PATH = os.path.join(BASE_DIR, "data", "drive_test_data.csv")
MODEL_PATH = os.path.join(BASE_DIR, "app", "models", "call_drop_model.pkl")

# ===============================
# LOAD DATA ONCE (IMPORTANT)
# ===============================
if os.path.exists(DATA_PATH):
    data = pd.read_csv(DATA_PATH)
else:
    data = None

# ===============================
# LOAD MODEL ONCE (IMPORTANT)
# ===============================
if os.path.exists(MODEL_PATH):
    call_drop_model = joblib.load(MODEL_PATH)
else:
    call_drop_model = None


# =====================================================
# CALL DROP RISK PREDICTION (WITH PROBABILITY + LEVEL)
# =====================================================
def predict_call_drop(RSRP, SINR, RSRQ, throughput_dl, latency, speed):

    if call_drop_model is None:
        return {"error": "Model not trained"}

    input_df = pd.DataFrame([{
        "RSRP": RSRP,
        "SINR": SINR,
        "RSRQ": RSRQ,
        "throughput_dl": throughput_dl,
        "latency": latency,
        "speed": speed
    }])

    # Get probability of class 1 (call drop)
    prob = call_drop_model.predict_proba(input_df)[0][1]

    # Telecom-style thresholding
    if prob > 0.6:
        risk_level = "HIGH"
    elif prob > 0.4:
        risk_level = "MEDIUM"
    else:
        risk_level = "LOW"

    return {
        "risk_probability": round(float(prob), 3),
        "risk_level": risk_level
    }


# ===============================
# NETWORK SUMMARY STATS
# ===============================
def summary_stats():

    if data is None:
        return {"error": "Dataset not found"}

    return {
        "avg_RSRP": round(float(data["RSRP"].mean()), 2),
        "avg_SINR": round(float(data["SINR"].mean()), 2),
        "call_drop_rate": round(float(data["call_drop"].mean()), 4)
    }