from flask import Flask, request, jsonify, render_template
import os

app = Flask(__name__)

UPLOAD_FOLDER = "static/uploads"

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/predict", methods=["POST"])
def predict():

    nitrogen = float(request.form["nitrogen"])
    phosphorus = float(request.form["phosphorus"])
    potassium = float(request.form["potassium"])
    temperature = float(request.form["temperature"])

    # Soil type directly from form
    soil_type = request.form.get("soilType")

    # Yield prediction logic
    base = (nitrogen * 0.8) + (phosphorus * 1.2) + (potassium * 0.9)

    soil_factor = {
        "clay": 0.95,
        "loam": 1.15,
        "sandy": 0.85
    }

    predicted_yield = int(base * soil_factor.get(soil_type, 1) * 2.5)

    confidence = 85

    return jsonify({
        "yield": predicted_yield,
        "confidence": confidence
    })


if __name__ == "__main__":
    app.run(debug=True)