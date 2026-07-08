# Diabetes Risk Prediction System

A full-stack, polyglot microservice project (college project) that predicts diabetes risk
(Low / Medium / High) from basic health metrics using a trained ML model, served through a
REST API and displayed on a web dashboard with basic explainability (which factors drove the
prediction).

## Problem Statement

Diabetes is a widespread chronic condition where early risk awareness can prompt earlier
lifestyle changes and clinical follow-up. This project builds an educational, end-to-end
system — from a trained classifier to a usable web dashboard — that estimates a patient's
diabetes risk from 8 simple health measurements and explains which inputs most influenced
the prediction.

**This is not a diagnostic tool.** See [Ethical Disclaimer](#ethical-disclaimer).

## Dataset

**Pima Indians Diabetes Dataset** — 768 records, 8 features (Pregnancies, Glucose,
BloodPressure, SkinThickness, Insulin, BMI, DiabetesPedigreeFunction, Age) and a binary
Outcome column, originally from the National Institute of Diabetes and Digestive and Kidney
Diseases, commonly distributed via the UCI ML Repository / Kaggle
(`uciml/pima-indians-diabetes-database`).

`ml-service/download_data.py` fetches the dataset (Kaggle API if credentials are configured,
otherwise a public UCI-derived mirror) and falls back to generating a synthetic dataset with
matching schema/distributions if neither is reachable, so the pipeline is runnable end-to-end
without network access.

### Limitations (explicit, not hidden)

- **Demographic bias**: the dataset only covers **female patients of Pima Indian heritage,
  aged 21+**. A model trained on it does not generalize to men, other ethnicities, or younger
  patients — this is a fundamental limitation of the source data, not a modeling choice.
- **Small sample size**: 768 records is small by modern ML standards, which limits how much
  the model can be trusted to generalize even within its target population.
- **Data quality**: several fields (Glucose, BloodPressure, SkinThickness, Insulin, BMI) use
  `0` to represent missing measurements rather than true zero values; these are median-imputed
  during preprocessing.

## Architecture

```
diabetes-prediction-system/
├── ml-service/              # Python — trains + serves the model (FastAPI)
│   ├── data/diabetes.csv
│   ├── train.py             # preprocessing, training, evaluation, saves model.pkl
│   ├── app.py                # FastAPI: POST /predict with per-request SHAP explanations
│   ├── download_data.py      # dataset fetch + synthetic fallback
│   ├── model.pkl / shap_summary.png
│   └── Dockerfile
│
├── backend/                  # Express + TypeScript API
│   ├── prisma/schema.prisma  # User, Patient, Prediction models
│   ├── src/
│   │   ├── routes/           # predict.route.ts, history.route.ts, user.route.ts
│   │   ├── controllers/      # predict.controller.ts, history.controller.ts, user.controller.ts
│   │   ├── services/mlClient.ts   # HTTP client to ml-service
│   │   ├── middleware/       # validate.ts (Zod), errorHandler.ts
│   │   └── index.ts
│   └── Dockerfile
│
├── frontend/                  # Next.js 14 App Router
│   ├── app/page.tsx             # landing page (hero, how-it-works, stats)
│   ├── app/predict/page.tsx     # prediction form + animated result reveal
│   ├── app/profile/page.tsx     # lightweight local profile + checkup summary
│   ├── app/history/page.tsx     # past predictions, expandable rows, filters
│   └── components/              # Navbar, PredictionForm, RiskGauge, FactorsChart, shadcn/ui
│
├── docker-compose.yml         # postgres + ml-service + backend (frontend runs via `npm run dev`)
└── .env.example
```

```
┌─────────────┐      HTTP       ┌──────────────┐      HTTP       ┌──────────────┐
│  Next.js    │ ───────────────▶│   Express    │ ───────────────▶│   FastAPI    │
│  Frontend   │◀─────────────── │   Backend    │◀─────────────── │  ML Service  │
│ (port 3000) │     JSON        │ (port 4000)  │  riskScore,     │ (port 8000)  │
└─────────────┘                 └──────┬───────┘  riskLevel,     └──────────────┘
                                        │           topFactors      trained on
                                        ▼ Prisma                    scikit-learn/
                                 ┌──────────────┐                   XGBoost/SHAP
                                 │  PostgreSQL  │
                                 │ (port 5432)  │
                                 └──────────────┘
```

**Why a separate ML microservice?** The model, scaler, and SHAP explainer are all
scikit-learn/XGBoost/SHAP Python objects with no equivalent Node.js runtime. Rather than
shelling out to Python from Node (fragile, hard to scale independently), inference is
isolated behind its own HTTP API — the backend just makes a network call, same as any other
dependency.

## Model Comparison

Produced by `ml-service/train.py` on an 80/20 stratified split, after median-imputing
zero-as-missing values and applying SMOTE to the (imbalanced, ~65% non-diabetic) training set:

| Model               | Accuracy | Precision | Recall | F1    | ROC-AUC |
|---------------------|---------:|----------:|-------:|------:|--------:|
| Logistic Regression |    0.714 |     0.581 |  0.667 | 0.621 |   0.811 |
| Random Forest       |    0.740 |     0.613 |  0.704 | 0.655 |   0.817 |
| **XGBoost**         |    0.753 |     0.629 |  0.722 | 0.672 | **0.821** |

**XGBoost** was selected (best ROC-AUC) and is the model saved to `model.pkl` / served by
`app.py`. A global SHAP summary plot is saved to `ml-service/shap_summary.png`; the API also
returns per-request SHAP values as `topFactors` for individual predictions.

Risk level thresholds (`app.py`): Low < 0.33, Medium 0.33–0.66, High > 0.66. These are
**simplified, illustrative cut points chosen for this project — not clinical guidance.**

## Frontend Routes & Profile Scope Decision

The frontend is split into four routes rather than one long form:

- `/` — landing page (hero, "how it works", model stats, disclaimer)
- `/predict` — the actual prediction tool (2-step form, live illustrative range
  indicators, animated risk gauge + SHAP factor chart reveal)
- `/profile` — a lightweight local profile (name/age/sex + checkup summary)
- `/history` — past checkups for that profile, with expandable rows, sort, and filters

**Profile identity is intentionally simplified**: instead of building real authentication,
each browser generates a UUID (via `crypto.randomUUID()`, persisted in `localStorage`) that
identifies a `User` record in Postgres. There's no password or login flow — the UUID *is* the
session. This was a deliberate scope decision for a college project; a production version
would replace it with real auth (e.g. NextAuth or Clerk), listed under
[Future Improvements](#future-improvements).

## How to Run

1. **Backend services** (Postgres, ML service, backend API):
   ```bash
   cp .env.example .env
   docker compose up --build
   ```
   This builds and starts `postgres` (5432), `ml-service` (8000), and `backend` (4000). The
   backend container runs `prisma migrate deploy` automatically on startup.

2. **Frontend** (run separately for fast local dev):
   ```bash
   cd frontend
   npm install
   echo "NEXT_PUBLIC_API_URL=http://localhost:4000" > .env.local
   npm run dev
   ```
   Visit http://localhost:3000.

3. **(Optional) Retrain the model** — regenerates `model.pkl` and `shap_summary.png`:
   ```bash
   cd ml-service
   python3 -m venv venv && source venv/bin/activate
   pip install -r requirements.txt
   python download_data.py   # only needed if data/diabetes.csv is missing
   python train.py
   ```

4. **(Optional) Local Prisma migrations** against a non-Docker Postgres:
   ```bash
   cd backend
   npm install
   npx prisma migrate dev
   ```

## Ethical Disclaimer

**This tool is for educational purposes only and is not a medical diagnostic device.**
It is displayed on every screen that shows a prediction.

- **False negatives vs. false positives in a health context are not symmetric.** A false
  negative (telling an at-risk patient they're low risk) can delay care-seeking behavior with
  real health consequences; a false positive mostly causes unnecessary worry or a follow-up
  test. In a real clinical deployment this asymmetry would justify tuning the model to favor
  recall over precision (fewer missed at-risk patients, more false alarms) — but doing so
  responsibly requires clinical input this project does not have. The model here is optimized
  for balanced performance (ROC-AUC) for teaching purposes, not tuned for a clinical
  risk-tolerance profile.
- **Why this isn't diagnostic**: the model is trained on a small (768-record), demographically
  narrow dataset (see [Limitations](#limitations-explicit-not-hidden)), was never validated
  against clinical outcomes, and its "explanations" (SHAP values) describe what drove the
  *model's* prediction, not medical causation. Any real risk assessment requires a healthcare
  professional and proper diagnostic tests (e.g., fasting glucose, HbA1c, OGTT).

## Future Improvements

- Train on a larger, more demographically diverse dataset to reduce bias and improve
  generalizability.
- Replace the browser-UUID profile with real authentication (e.g. NextAuth or Clerk) and
  authorization, so patient data isn't publicly writable/readable.
- Support multiple conditions (e.g., hypertension, cardiovascular risk) behind the same
  architecture, reusing the ML-service-as-a-microservice pattern.
- Add model monitoring/versioning (e.g., track ROC-AUC drift as new data arrives) rather than
  a single static `model.pkl`.
- Clinical-input-driven threshold tuning (recall-oriented) instead of the current illustrative
  thresholds.
