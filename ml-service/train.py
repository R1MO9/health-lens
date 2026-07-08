"""
Trains and compares three classifiers for diabetes risk prediction, then
persists the best-performing one (by ROC-AUC) alongside its fitted scaler
for use by app.py at inference time.
"""

import os
import joblib
import numpy as np
import pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import shap

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score, roc_auc_score,
)
from imblearn.over_sampling import SMOTE
from xgboost import XGBClassifier

BASE_DIR = os.path.dirname(__file__)
DATA_PATH = os.path.join(BASE_DIR, "data", "diabetes.csv")
MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")
SHAP_PLOT_PATH = os.path.join(BASE_DIR, "shap_summary.png")

FEATURES = [
    "Pregnancies", "Glucose", "BloodPressure", "SkinThickness",
    "Insulin", "BMI", "DiabetesPedigreeFunction", "Age",
]
# In this dataset a recorded 0 for these columns is a missing value, not a
# real physiological measurement (e.g. BloodPressure of 0), so they need
# median imputation rather than being treated as valid data.
ZERO_AS_MISSING = ["Glucose", "BloodPressure", "SkinThickness", "Insulin", "BMI"]


def load_and_clean() -> pd.DataFrame:
    df = pd.read_csv(DATA_PATH)
    for col in ZERO_AS_MISSING:
        df[col] = df[col].replace(0, np.nan)
        df[col] = df[col].fillna(df[col].median())
    return df


def evaluate(name, model, X_test, y_test) -> dict:
    y_pred = model.predict(X_test)
    y_proba = model.predict_proba(X_test)[:, 1]
    return {
        "model": name,
        "accuracy": accuracy_score(y_test, y_pred),
        "precision": precision_score(y_test, y_pred),
        "recall": recall_score(y_test, y_pred),
        "f1": f1_score(y_test, y_pred),
        "roc_auc": roc_auc_score(y_test, y_proba),
        "_fitted": model,
    }


def main():
    df = load_and_clean()
    X = df[FEATURES]
    y = df["Outcome"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)

    # ~65% of records are non-diabetic; SMOTE rebalances the *training* set
    # only, so evaluation still reflects the real-world class distribution.
    smote = SMOTE(random_state=42)
    X_train_res, y_train_res = smote.fit_resample(X_train_scaled, y_train)

    models = {
        "Logistic Regression": LogisticRegression(
            max_iter=1000, class_weight="balanced", random_state=42
        ),
        "Random Forest": RandomForestClassifier(
            n_estimators=300, class_weight="balanced", random_state=42
        ),
        "XGBoost": XGBClassifier(
            n_estimators=300, max_depth=4, learning_rate=0.05,
            eval_metric="logloss", random_state=42,
        ),
    }

    results = []
    for name, model in models.items():
        model.fit(X_train_res, y_train_res)
        results.append(evaluate(name, model, X_test_scaled, y_test))

    print("\nModel comparison (test set):")
    header = f"{'Model':<22}{'Accuracy':>10}{'Precision':>12}{'Recall':>10}{'F1':>10}{'ROC-AUC':>10}"
    print(header)
    print("-" * len(header))
    for r in results:
        print(
            f"{r['model']:<22}{r['accuracy']:>10.3f}{r['precision']:>12.3f}"
            f"{r['recall']:>10.3f}{r['f1']:>10.3f}{r['roc_auc']:>10.3f}"
        )

    best = max(results, key=lambda r: r["roc_auc"])
    best_model = best["_fitted"]
    print(f"\nBest model by ROC-AUC: {best['model']} ({best['roc_auc']:.3f})")

    joblib.dump({"model": best_model, "scaler": scaler, "features": FEATURES}, MODEL_PATH)
    print(f"Saved model + scaler to {MODEL_PATH}")

    # Global SHAP summary for the report. TreeExplainer works directly for
    # RF/XGBoost; Logistic Regression falls back to a linear explainer.
    try:
        if hasattr(best_model, "feature_importances_"):
            explainer = shap.TreeExplainer(best_model)
        else:
            explainer = shap.LinearExplainer(best_model, X_train_res)
        shap_values = explainer.shap_values(X_test_scaled)
        if isinstance(shap_values, list):  # binary classifiers may return [class0, class1]
            shap_values = shap_values[1]

        plt.figure()
        shap.summary_plot(
            shap_values, X_test_scaled, feature_names=FEATURES, show=False
        )
        plt.tight_layout()
        plt.savefig(SHAP_PLOT_PATH, dpi=150)
        plt.close()
        print(f"Saved SHAP summary plot to {SHAP_PLOT_PATH}")
    except Exception as exc:  # noqa: BLE001 - SHAP plot is nice-to-have for the report
        print(f"Could not generate SHAP summary plot: {exc}")


if __name__ == "__main__":
    main()
