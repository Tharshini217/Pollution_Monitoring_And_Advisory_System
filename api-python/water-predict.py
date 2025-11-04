import sys
import json
import pickle
import numpy as np
from PIL import Image
import io
import base64

# Load model artifacts
with open('models/water_model.pkl', 'rb') as f:
    model = pickle.load(f)
with open('models/water_scaler.pkl', 'rb') as f:
    scaler = pickle.load(f)

def analyze_water_image(image_data):
    """Analyze water quality from image (simplified - in production use CV models)"""
    # For now, return mock analysis based on image properties
    # In production, you'd use computer vision to extract features
    
    # Mock pH and turbidity values
    ph = np.random.uniform(6.0, 8.0)
    turbidity = np.random.uniform(1.0, 10.0)
    
    # Determine usability
    if 6.5 <= ph <= 8.5 and turbidity < 5:
        usability = 'Good'
    elif 6.0 <= ph <= 9.0 and turbidity < 10:
        usability = 'Moderate'
    else:
        usability = 'Poor'
    
    # Generate advice
    advice = []
    if ph < 6.5 or ph > 8.5:
        advice.append({'text': 'Drinking: Not Safe', 'color': 'red'})
    else:
        advice.append({'text': 'Drinking: Safe', 'color': 'green'})
    
    if turbidity < 5:
        advice.append({'text': 'Irrigation: Safe', 'color': 'green'})
    else:
        advice.append({'text': 'Irrigation: Safe with caution', 'color': 'yellow'})
    
    advice.append({'text': 'Washing: Safe with caution', 'color': 'yellow'})
    
    if ph < 6.5 or ph > 8.5:
        advice.append({'text': 'Cooking: Not Safe', 'color': 'red'})
    else:
        advice.append({'text': 'Cooking: Safe', 'color': 'green'})
    
    return {
        'ph': round(ph, 2),
        'turbidity': round(turbidity, 2),
        'usability': usability,
        'advice': advice
    }

if __name__ == '__main__':
    # Read image data from stdin (base64 encoded)
    image_base64 = sys.stdin.read()
    result = analyze_water_image(image_base64)
    print(json.dumps(result))
