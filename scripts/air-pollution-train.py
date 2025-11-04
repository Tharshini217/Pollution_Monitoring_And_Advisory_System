import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.metrics import classification_report, accuracy_score
import pickle
import os

# Create models directory if it doesn't exist
os.makedirs('models', exist_ok=True)

# Load dataset
print("Loading air quality dataset...")
df = pd.read_csv('../dataset/air_quality.csv')


# Prepare features and target
# Assuming columns: PM2.5, NO2, O3, PM10, SO2, NH3, CO, Pb, CO_Level (target)
X = df[['PM2.5', 'NO2', 'O3', 'PM10', 'SO2', 'NH3', 'CO', 'Pb']]
y = df['CO_Level']

# Encode target labels
label_encoder = LabelEncoder()
y_encoded = label_encoder.fit_transform(y)

# Split data
X_train, X_test, y_train, y_test = train_test_split(X, y_encoded, test_size=0.2, random_state=42)

# Scale features
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Train model
print("Training Random Forest model...")
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train_scaled, y_train)

# Evaluate
y_pred = model.predict(X_test_scaled)
accuracy = accuracy_score(y_test, y_pred)
print(f"Model Accuracy: {accuracy:.2f}")
print("\nClassification Report:")
print(classification_report(y_test, y_pred, target_names=label_encoder.classes_))

# Save model artifacts
print("Saving model artifacts...")
with open('models/air_model.pkl', 'wb') as f:
    pickle.dump(model, f)
with open('models/air_scaler.pkl', 'wb') as f:
    pickle.dump(scaler, f)
with open('models/air_label_encoder.pkl', 'wb') as f:
    pickle.dump(label_encoder, f)

print("Air pollution model training complete!")
