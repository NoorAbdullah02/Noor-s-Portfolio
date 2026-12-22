# 🛡️ AI Cyber Attack Prediction Engine

> An XGBoost model that scores network flows as high- or low-risk, served through FastAPI and visualised in a React security dashboard.

[![Python](https://img.shields.io/badge/Python-3.8%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![XGBoost](https://img.shields.io/badge/XGBoost-FF6600?style=for-the-badge)](https://xgboost.readthedocs.io/)

**[Source](https://github.com/NoorAbdullah02/AI-Cyber-Attack-Prediction)**

## The problem

Security teams drown in flow logs. A rule-based alert fires on everything and nothing; by the time an analyst triages the queue, the useful signal is gone. The job is to rank traffic by risk before a human looks at it.

## What I built

- **Trained XGBoost binary classifier** — network-flow features in, risk class + score out.
- **Persisted inference artefacts** — `attack_predictor_model.pkl`, `scaler.pkl` and `feature_columns.pkl`, so training and serving cannot drift apart.
- **FastAPI backend** — a small, typed HTTP surface for single and batch predictions.
- **CLI batch mode** — score `.csv` / `.parquet` flow logs offline with `attack_prediction.py`.
- **React + Vite dashboard** — upload or stream flows and read the risk breakdown visually.

## Architecture

```text
network flow CSV / API request
        │
        ▼
  feature alignment (feature_columns.pkl)
        │
        ▼
  StandardScaler → XGBoost → HIGH / LOW risk + score
        │
        ├── FastAPI  → React dashboard
        └── CLI      → batch CSV / Parquet report
```

## Stack

`Python` · `XGBoost` · `scikit-learn` · `FastAPI` · `pandas` · `React` · `Vite`

## Run it

```bash
git clone https://github.com/NoorAbdullah02/AI-Cyber-Attack-Prediction.git
cd AI-Cyber-Attack-Prediction
pip install -r requirements.txt
python server.py          # API on http://127.0.0.1:8000

cd dashboard && npm install && npm run dev
```
