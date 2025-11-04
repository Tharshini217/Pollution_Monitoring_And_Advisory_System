import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import classification_report, accuracy_score
import pickle
import os

# Create models directory if it doesn't exist
os.makedirs('models', exist_ok=True)

# Load dataset
print("Loading noise pollution dataset...")
df = pd.read_csv('datasets/noise_data.csv')

# Prepare features and target
# Assuming columns: duration, freq_sd, spectral_centroid, spectral_bandwidth, 
# mfcc_mean, pitch, sound_type (target)
feature_columns = ['duration', 'freq_sd', 'spectral_centroid', 'spectral_bandwidth', 
                   'mfcc_mean', 'pitch']
X = df[feature_columns]
y = df['sound_type']

# Encode target labels
label_encoder = LabelEncoder()
y_encoded = label_encoder.fit_transform(y)

# Split data
X_train, X_test, y_train, y_test = train_test_split(X, y_encoded, test_size=0.2, random_state=42)

# Train model (no scaling needed for tree-based models, but can add if desired)
print("Training Random Forest model...")
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Evaluate
y_pred = model.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)
print(f"Model Accuracy: {accuracy:.2f}")
print("\nClassification Report:")
print(classification_report(y_test, y_pred, target_names=label_encoder.classes_))

# Save model artifacts
print("Saving model artifacts...")
with open('models/noise_model.pkl', 'wb') as f:
    pickle.dump(model, f)
with open('models/noise_label_encoder.pkl', 'wb') as f:
    pickle.dump(label_encoder, f)

print("Noise pollution model training complete!")
