from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

model = joblib.load("nids_model.pkl")

@app.route("/")
def home():
    return "AI-Based NIDS Backend Running 🚀"

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    features = np.array([
        data['flow_duration'],
        data['total_fwd_packets'],
        data['packet_length_mean']
    ], dtype=float).reshape(1, -1)

    pred = model.predict(features)[0]
    proba = model.predict_proba(features)[0]
    confidence = round(max(proba) * 100, 2)

    result = "🚨 DDoS Attack" if pred == 1 else "✅ Normal Traffic"

    return jsonify({
        "prediction": result,
        "confidence": confidence
    })

if __name__ == "__main__":
    import os
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)

