"""
Diabetes risk predictor — Module 1 of a multi-disease platform. Each disease
gets its own router/model file under `routers/`, mounted at `/predict/<slug>`
in app.py, so adding e.g. heart disease later means adding
`routers/heart_disease.py` and one line in app.py, not restructuring this one.
"""

import os
import joblib
import numpy as np
import shap
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

BASE_DIR = os.path.dirname(os.path.dirname(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")

# Simplified illustrative thresholds only — not derived from clinical
# guidelines. Real risk stratification would need domain expert input.
LOW_THRESHOLD = 0.33
HIGH_THRESHOLD = 0.66

router = APIRouter(prefix="/predict/diabetes", tags=["diabetes"])

_bundle = joblib.load(MODEL_PATH)
_model = _bundle["model"]
_scaler = _bundle["scaler"]
_features = _bundle["features"]

_explainer = (
    shap.TreeExplainer(_model)
    if hasattr(_model, "feature_importances_")
    else shap.LinearExplainer(_model, np.zeros((1, len(_features))))
)


class PredictRequest(BaseModel):
    Pregnancies: float = Field(..., ge=0, le=20)
    Glucose: float = Field(..., ge=0, le=300)
    BloodPressure: float = Field(..., ge=0, le=200)
    SkinThickness: float = Field(..., ge=0, le=100)
    Insulin: float = Field(..., ge=0, le=900)
    BMI: float = Field(..., ge=0, le=70)
    DiabetesPedigreeFunction: float = Field(..., ge=0, le=3)
    Age: float = Field(..., ge=1, le=120)


class Factor(BaseModel):
    feature: str
    impact: float


class PredictResponse(BaseModel):
    riskScore: float
    riskLevel: str
    factors: list[Factor]


def risk_level(score: float) -> str:
    if score < LOW_THRESHOLD:
        return "Low"
    if score < HIGH_THRESHOLD:
        return "Medium"
    return "High"


@router.post("", response_model=PredictResponse)
def predict(payload: PredictRequest):
    try:
        x = np.array([[getattr(payload, f) for f in _features]])
        x_scaled = _scaler.transform(x)

        score = float(_model.predict_proba(x_scaled)[0, 1])

        shap_values = _explainer.shap_values(x_scaled)
        if isinstance(shap_values, list):
            shap_values = shap_values[1]
        impacts = shap_values[0]

        # Full 8-factor breakdown (not just top N) — the backend builds a
        # per-factor report from this, not only a "top contributors" chart.
        ranked = sorted(
            zip(_features, impacts), key=lambda pair: abs(pair[1]), reverse=True
        )
        factors = [Factor(feature=name, impact=float(impact)) for name, impact in ranked]

        return PredictResponse(
            riskScore=score,
            riskLevel=risk_level(score),
            factors=factors,
        )
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(status_code=500, detail=str(exc)) from exc
