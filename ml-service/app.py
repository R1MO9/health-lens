"""
FastAPI entrypoint. Each disease predictor lives in its own router under
`routers/` and is mounted here — this file stays a thin registry so adding a
new disease module later is additive, not a rewrite of this service.
"""

from fastapi import FastAPI
from routers import diabetes

app = FastAPI(title="HealthLens ML Service")

app.include_router(diabetes.router)


@app.get("/health")
def health():
    return {"status": "ok"}
