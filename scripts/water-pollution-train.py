import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, accuracy_score
import pickle
import os

# Create models directory if it doesn't exist
os.makedirs('models', exist_ok=True)

# Load dataset
print("Loading water quality dataset...")
df = pd.read_csv('datasets/water_quality.csv')

# Prepare features and target
# Assuming columns: ph, Hardness, Solids, Chloramines, Sulfate, Conductivity, 
# Organic_carbon, Trihalomethanes, Turbidity, Potability (target)
feature_columns = ['ph', 'Hardness', 'Solids', 'Chloramines', 'Sulfate', 
                   'Conductivity', 'Organic_carbon', 'Trihalomethanes', 'Turbidity']
X = df[feature_columns]
y = df['Potability']

# Handle missing values
X = X.fillna(X.mean())

# Split data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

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
print(classification_report(y_test, y_pred))

# Save model artifacts
print("Saving model artifacts...")
with open('models/water_model.pkl', 'wb') as f:
    pickle.dump(model, f)
with open('models/water_scaler.pkl', 'wb') as f:
    pickle.dump(scaler, f)

print("Water pollution model training complete!")
