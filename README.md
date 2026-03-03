📡 5G Network Intelligence Platform

An AI-powered telecom analytics suite designed to transform raw 5G drive-test data into actionable network intelligence.
Built to simulate a real-world telecom AI product used by operators like Jio, Airtel, or Vodafone for proactive network optimization.

🚀 Overview

5G Network Intelligence Platform is an end-to-end AI system that:
Predicts Call Drop Risk
Detects Network Anomalies
Visualizes Coverage Insights
Provides Explainable AI
Offers a multi-page enterprise dashboard
It combines Machine Learning, FastAPI, and React into a production-style architecture.

🧠 Core Features
🔥 AI Call Drop Risk Predictor

Uses XGBoost to predict probability of call drop based on:
RSRP
SINR
RSRQ
Throughput
Latency
Speed
Returns:
Risk Probability
Risk Level (LOW / MEDIUM / HIGH)

📡 Anomaly Detection Engine

Isolation Forest model identifies abnormal network behavior such as:
Sudden signal degradation
Latency spikes
Throughput collapse
Helps telecom teams detect issues before customers complain.

🗺 Coverage Heatmap

Visual signal strength visualization across drive-test samples.

Enables:
Weak coverage zone detection
Capacity planning insights
Network expansion strategy

🧠 Explainable AI Panel

Feature contribution insights showing:
Which signal metric impacted prediction
Why a call drop risk is high
Transparent ML decision reasoning

🏗 Architecture

Frontend:
React.js
Modern enterprise UI design
Multi-page dashboard

Backend:
FastAPI
REST API architecture
Modular service layer

Machine Learning:
XGBoost (Classification)
Isolation Forest (Anomaly Detection)
Joblib model persistence

📁 Project Structure
backend/
  app/
    api/
    services/
    models/
  data/
  scripts/
  main.py

frontend/
  src/
    pages/
    components/
    App.js
⚙️ Installation Guide
1️⃣ Clone Repository
git clone https://github.com/yourusername/5G-Network-Intelligence-Platform.git
2️⃣ Backend Setup
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt

Train models:
python scripts/train_model.py

Start backend:
uvicorn app.main:app --reload

Runs on:

http://localhost:8000
3️⃣ Frontend Setup
cd frontend
npm install
npm start

Runs on:

http://localhost:3000
📊 API Endpoints
Endpoint	Description
/predict	Predict call drop risk
/summary	Network statistics overview
/anomaly	Detect anomalous network samples
🎯 Problem Statement

Telecom operators face:
High call drop complaints
Poor signal zones
Manual network troubleshooting
Reactive instead of proactive optimization
This platform enables:
Predictive network risk monitoring
Early anomaly detection
Data-driven decision making
AI-powered telecom optimization

🏢 Real-World Use Cases
5G Drive Test Analysis
Network Operations Center (NOC)
Telecom AI Monitoring Systems
Smart Infrastructure Optimization

💡 Future Enhancements

Real-time streaming ingestion
Geo-spatial heatmaps (Leaflet/Mapbox)
Time-series LSTM forecasting
Kubernetes deployment
CI/CD integration
Role-based access control
