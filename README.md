🌾 Crop Yield Prediction System

A Machine Learning based web application that predicts crop yield using soil nutrients, environmental parameters, and crop information.
The system helps farmers and agricultural planners estimate productivity and make better farming decisions.

📌 Project Overview

Agriculture productivity depends on multiple factors such as:

Soil nutrients

Temperature

Soil moisture

Soil pH

Organic carbon

Groundwater availability

This project uses these parameters to predict crop yield and provide farming recommendations using a web-based interface.

The system allows users to input agricultural parameters and receive:

Estimated crop yield

Soil health analysis

Fertilizer recommendations

Pest and disease control suggestions

🚀 Features

✅ Crop yield prediction based on soil and environmental factors
✅ Soil health analysis
✅ Fertilizer recommendations
✅ Pest and disease control suggestions
✅ Interactive web interface
✅ Machine Learning based prediction model
✅ Image upload support for soil analysis

🧠 Machine Learning Algorithms Used

The project explores multiple ML algorithms for prediction:

Random Forest

Support Vector Machine (SVM)

Gradient Boosting

Extra Trees

XGBoost

Random Forest is used as the primary prediction model due to its high accuracy and robustness.

🛠️ Technology Stack
Backend

Python

Flask

Scikit-learn

NumPy

Pandas

Frontend

HTML

CSS

JavaScript

Machine Learning

Random Forest

Support Vector Machines

Gradient Boosting

📊 Input Parameters

The system takes the following agricultural inputs:

Parameter	Description
Nitrogen (N)	Soil nitrogen content
Phosphorus (P)	Soil phosphorus content
Potassium (K)	Soil potassium content
Temperature	Environmental temperature
Soil pH	Soil acidity/alkalinity
Soil Moisture	Water content in soil
Organic Carbon	Soil organic matter
Groundwater Level	Availability of underground water
Crop Type	Selected crop
Season	Agricultural season
District	Location information
🖥️ System Architecture
User Input (Web Interface)
        ↓
Flask Web Server
        ↓
Machine Learning Model
        ↓
Yield Prediction
        ↓
Soil Analysis + Recommendations
        ↓
Results Displayed on Web Dashboard
📂 Project Structure
CropYieldProject
│
├── server.py
├── requirements.txt
│
├── templates
│   └── index.html
│
└── static
    ├── css
    │   └── style.css
    │
    ├── js
    │   └── app.js
    │
    └── uploads
