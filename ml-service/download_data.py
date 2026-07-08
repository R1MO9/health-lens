"""
Fetches the Pima Indians Diabetes dataset into data/diabetes.csv.

Primary source: Kaggle `uciml/pima-indians-diabetes-database`. Kaggle requires
an authenticated API token (~/.kaggle/kaggle.json), which most environments
running this script won't have configured, so we try that first and fall
back to a public UCI-derived mirror, and finally to a synthetic dataset
generated with the same schema/summary statistics so the pipeline stays
runnable end-to-end without any network access at all.
"""

import os
import sys
import numpy as np
import pandas as pd

DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
OUT_PATH = os.path.join(DATA_DIR, "diabetes.csv")

COLUMNS = [
    "Pregnancies", "Glucose", "BloodPressure", "SkinThickness",
    "Insulin", "BMI", "DiabetesPedigreeFunction", "Age", "Outcome",
]

MIRROR_URL = "https://raw.githubusercontent.com/jbrownlee/Datasets/master/pima-indians-diabetes.data.csv"


def try_kaggle() -> bool:
    try:
        import kaggle  # requires kaggle.json credentials
        kaggle.api.dataset_download_files(
            "uciml/pima-indians-diabetes-database", path=DATA_DIR, unzip=True
        )
        downloaded = os.path.join(DATA_DIR, "diabetes.csv")
        return os.path.exists(downloaded)
    except Exception as exc:  # noqa: BLE001 - any failure just falls through
        print(f"Kaggle download unavailable ({exc}); trying mirror...")
        return False


def try_mirror() -> bool:
    try:
        df = pd.read_csv(MIRROR_URL, header=None, names=COLUMNS)
        os.makedirs(DATA_DIR, exist_ok=True)
        df.to_csv(OUT_PATH, index=False)
        return True
    except Exception as exc:  # noqa: BLE001
        print(f"Mirror download failed ({exc}); generating synthetic fallback...")
        return False


def generate_synthetic(n: int = 768, seed: int = 42) -> None:
    """Synthetic data matching the real dataset's rough distributions, so the
    pipeline is runnable end-to-end with zero network access. NOT a
    substitute for the real dataset in the final report."""
    rng = np.random.default_rng(seed)
    outcome = rng.binomial(1, 0.35, n)

    def mix(mean0, sd0, mean1, sd1, low, high):
        vals = np.where(
            outcome == 1,
            rng.normal(mean1, sd1, n),
            rng.normal(mean0, sd0, n),
        )
        return np.clip(vals, low, high)

    df = pd.DataFrame({
        "Pregnancies": np.clip(rng.poisson(3, n) + outcome, 0, 17),
        "Glucose": mix(110, 25, 145, 30, 0, 200),
        "BloodPressure": mix(68, 12, 74, 13, 0, 122),
        "SkinThickness": mix(20, 12, 25, 12, 0, 99),
        "Insulin": mix(70, 90, 120, 110, 0, 846),
        "BMI": mix(30, 6, 35, 7, 0, 67),
        "DiabetesPedigreeFunction": np.clip(mix(0.35, 0.2, 0.55, 0.3, 0.08, 2.42), 0.08, 2.42),
        "Age": np.clip(mix(29, 9, 37, 11, 21, 81), 21, 81).astype(int),
        "Outcome": outcome,
    })
    os.makedirs(DATA_DIR, exist_ok=True)
    df.to_csv(OUT_PATH, index=False)
    print(f"Synthetic fallback dataset written to {OUT_PATH}")


if __name__ == "__main__":
    if os.path.exists(OUT_PATH):
        print(f"{OUT_PATH} already exists, skipping download.")
        sys.exit(0)

    if try_kaggle() or try_mirror():
        print(f"Dataset written to {OUT_PATH}")
    else:
        generate_synthetic()
