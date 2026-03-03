import pandas as pd
import numpy as np

np.random.seed(42)
rows = 5000

data = pd.DataFrame({
    "RSRP": np.random.uniform(-120, -50, rows),
    "SINR": np.random.uniform(-5, 30, rows),
    "RSRQ": np.random.uniform(-20, -3, rows),
    "throughput_dl": np.random.uniform(0, 150, rows),
    "latency": np.random.uniform(10, 200, rows),
    "speed": np.random.uniform(0, 100, rows),
})

data["call_drop"] = np.where(
    (data["RSRP"] < -110) & (data["SINR"] < 0), 1, 0
)

data.to_csv("../data/drive_test_data.csv", index=False)
print("Dataset Generated Successfully")
