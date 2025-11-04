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
df = pd.read_csv('dataset/air_quality.csv')

# Display dataset info
print(f"Dataset shape: {df.shape}")
print(f"Columns: {df.columns.tolist()}")
print(f"First few rows:\n{df.head()}")

# Handle missing values (marked as -200 in air quality data)
df = df.replace(-200, np.nan)
df = df.dropna()

# Prepare features and target - using actual columns from your dataset
# Assuming CO_level is the target (or similar classification column)
feature_cols = ['CO_GT', 'PT08_S1_CO', 'NMHC_GT', 'C6H6_GT', 'PT08_S2_NMHC', 
                'Nox_GT', 'PT08_S3_Nox', 'NO2_GT', 'PT08_S4_NO2', 'PT08_S5_O3', 'T', 'RH', 'AH']

# Check which columns exist
available_cols = [col for col in feature_cols if col in df.columns]
print(f"Available feature columns: {available_cols}")

X = df[available_cols]
# Use CO_level as target if it exists, otherwise create one based on CO_GT
if 'CO_level' in df.columns:
    y = df['CO_level']
else:
    # Create target based on CO_GT values
    y = pd.cut(df['CO_GT'], bins=3, labels=['Low', 'Medium', 'High'])

print(f"Target distribution:\n{y.value_counts()}")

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
model = RandomForestClassifier(n_estimators=100, random_state=42, n_jobs=-1)
model.fit(X_train_scaled, y_train)

# Evaluate
y_pred = model.predict(X_test_scaled)
accuracy = accuracy_score(y_test, y_pred)
print(f"\nModel Accuracy: {accuracy:.2f}")
print("\nClassification Report:")
print(classification_report(y_test, y_pred, target_names=label_encoder.classes_))

# Save model artifacts
print("\nSaving model artifacts...")
with open('models/air_model.pkl', 'wb') as f:
    pickle.dump(model, f)
with open('models/air_scaler.pkl', 'wb') as f:
    pickle.dump(scaler, f)
with open('models/air_label_encoder.pkl', 'wb') as f:
    pickle.dump(label_encoder, f)

print("Air pollution model training complete!")
