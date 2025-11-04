import sys
import json
import pickle
import numpy as np

# Load model artifacts
with open('models/soil_model.pkl', 'rb') as f:
    model = pickle.load(f)
with open('models/soil_scaler.pkl', 'rb') as f:
    scaler = pickle.load(f)

def analyze_soil_image(image_data):
    """Analyze soil quality from image (simplified - in production use CV models)"""
    # Mock soil analysis values
    soil_types = ['Loamy', 'Sandy', 'Clay', 'Silty']
    soil_type = np.random.choice(soil_types)
    
    ph = np.random.uniform(5.5, 8.0)
    nitrogen = np.random.randint(20, 80)
    phosphorus = np.random.randint(15, 60)
    potassium = np.random.randint(30, 80)
    organic_matter = np.random.uniform(1.5, 5.0)
    
    # Determine suitability
    if ph >= 6.0 and ph <= 7.5 and nitrogen > 40:
        suitability = 'Good for Agriculture'
    elif ph >= 5.5 and ph <= 8.0:
        suitability = 'Moderate for Agriculture'
    else:
        suitability = 'Poor for Agriculture'
    
    # Generate advice
    advice = []
    if nitrogen > 40 and phosphorus > 30 and potassium > 40:
        advice.append({'text': 'Farming: Highly Suitable', 'color': 'green'})
    else:
        advice.append({'text': 'Farming: Moderate', 'color': 'yellow'})
    
    if soil_type in ['Loamy', 'Clay']:
        advice.append({'text': 'Construction: Moderate', 'color': 'yellow'})
    else:
        advice.append({'text': 'Construction: Not Suitable', 'color': 'red'})
    
    if organic_matter > 2.5:
        advice.append({'text': 'Gardening: Excellent', 'color': 'green'})
    else:
        advice.append({'text': 'Gardening: Moderate', 'color': 'yellow'})
    
    advice.append({'text': 'Heavy Metals: Not Detected', 'color': 'green'})
    
    return {
        'soilType': soil_type,
        'ph': round(ph, 1),
        'nitrogen': nitrogen,
        'phosphorus': phosphorus,
        'potassium': potassium,
        'organicMatter': round(organic_matter, 1),
        'suitability': suitability,
        'advice': advice
    }

if __name__ == '__main__':
    # Read image data from stdin (base64 encoded)
    image_base64 = sys.stdin.read()
    result = analyze_soil_image(image_base64)
    print(json.dumps(result))
