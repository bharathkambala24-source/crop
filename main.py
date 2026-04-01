import pandas as pd
import numpy as np

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC

from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense, LSTM, SimpleRNN

import joblib

# Load dataset
data = pd.read_csv("Crop_recommendation.csv")

X = data.drop("label", axis=1)
y = data["label"]

# Encode labels
encoder = LabelEncoder()
y = encoder.fit_transform(y)

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Scaling
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# -------------------
# Random Forest
# -------------------
rf = RandomForestClassifier(n_estimators=200)
rf.fit(X_train, y_train)

# -------------------
# SVM
# -------------------
svm = SVC(probability=True)
svm.fit(X_train, y_train)

# -------------------
# LSTM
# -------------------
X_train_dl = X_train.reshape((X_train.shape[0], X_train.shape[1], 1))
X_test_dl = X_test.reshape((X_test.shape[0], X_test.shape[1], 1))

lstm = Sequential()
lstm.add(LSTM(64, input_shape=(X_train_dl.shape[1], 1)))
lstm.add(Dense(32, activation="relu"))
lstm.add(Dense(len(np.unique(y)), activation="softmax"))

lstm.compile(loss="sparse_categorical_crossentropy", optimizer="adam", metrics=["accuracy"])
lstm.fit(X_train_dl, y_train, epochs=10, batch_size=32)

# -------------------
# RNN
# -------------------
rnn = Sequential()
rnn.add(SimpleRNN(64, input_shape=(X_train_dl.shape[1], 1)))
rnn.add(Dense(32, activation="relu"))
rnn.add(Dense(len(np.unique(y)), activation="softmax"))

rnn.compile(loss="sparse_categorical_crossentropy", optimizer="adam", metrics=["accuracy"])
rnn.fit(X_train_dl, y_train, epochs=10, batch_size=32)

# Save models
joblib.dump(rf, "models/rf_model.pkl")
joblib.dump(svm, "models/svm_model.pkl")
joblib.dump(scaler, "models/scaler.pkl")
joblib.dump(encoder, "models/label_encoder.pkl")

lstm.save("models/lstm_model.h5")
rnn.save("models/rnn_model.h5")

print("Hybrid models trained and saved.")