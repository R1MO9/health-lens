# Separate Python service: scikit-learn/XGBoost/SHAP have no good Node.js
# equivalents, so inference is isolated behind an HTTP API instead of trying
# to run Python in-process from the Node backend.
FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# model.pkl is expected to already exist (produced by train.py). If it
# doesn't, train on container start so the image is still runnable standalone.
RUN test -f model.pkl || python train.py

EXPOSE 8000

CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
