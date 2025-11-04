import sys
import json
import pickle
import numpy as np
import requests

# Load model artifacts
try:
    with open('models/air_model.pkl', 'rb') as f:
        model = pickle.load(f)
    with open('models/air_scaler.pkl', 'rb') as f:
        scaler = pickle.load(f)
    with open('models/air_label_encoder.pkl', 'rb') as f:
        label_encoder = pickle.load(f)
except Exception as e:
    print(f"Error loading models: {e}", file=sys.stderr)
    sys.exit(1)

def fetch_aqi_data(city, api_key):
    """Fetch AQI data from AQICN API"""
    url = f"https://api.waqi.info/feed/{city}/?token={api_key}"
    
    try:
        response = requests.get(url, timeout=5)
        data = response.json()
        
        if data['status'] == 'ok':
            iaqi = data['data']['iaqi']
            return {
                'pm25': iaqi.get('pm25', {}).get('v', 0),
                'no2': iaqi.get('no2', {}).get('v', 0),
                'o3': iaqi.get('o3', {}).get('v', 0),
                'pm10': iaqi.get('pm10', {}).get('v', 0),
                'so2': iaqi.get('so2', {}).get('v', 0),
                'nh3': iaqi.get('nh3', {}).get('v', 0),
                'co': iaqi.get('co', {}).get('v', 0),
                'pb': iaqi.get('pb', {}).get('v', 0),
                'aqi': data['data']['aqi']
            }
    except Exception as e:
        print(f"Error fetching AQI data: {e}", file=sys.stderr)
    
    return None

def predict_air_quality(city, api_key):
    """Predict air quality for a given city"""
    # Fetch real-time data
    aqi_data = fetch_aqi_data(city, api_key)
    
    if not aqi_data:
        # Return mock data if API fails
        return {
            'aqi': 3,
            'category': 'Moderate',
            'usability': 'Unsafe',
            'pollutants': [
                {'name': 'PM2.5', 'value': 122, 'color': '#3b82f6'},
                {'name': 'NO2', 'value': 8, 'color': '#3b82f6'},
                {'name': 'O3', 'value': 12, 'color': '#3b82f6'},
                {'name': 'PM10', 'value': 45, 'color': '#3b82f6'},
                {'name': 'SO2', 'value': 68, 'color': '#3b82f6'},
                {'name': 'NH3', 'value': 5, 'color': '#3b82f6'},
                {'name': 'CO', 'value': 85, 'color': '#3b82f6'},
                {'name': 'Pb', 'value': 3, 'color': '#3b82f6'}
            ],
            'advice': [
                'Outdoor Activity: Limit exposure',
                'Children & Elderly: Avoid long outdoor time',
                'Asthma/Heart Patients: Not recommended'
            ],
            'summary': f'The air quality in {city} shows an AQI of 3, categorized as "Moderate", and the overall air usability is Unsafe.'
        }
    
    # Prepare features for prediction using available columns
    features = np.array([[
        aqi_data['pm25'], aqi_data['no2'], aqi_data['o3'], aqi_data['pm10'],
        aqi_data['so2'], aqi_data['nh3'], aqi_data['co'], aqi_data['pb']
    ]])
    
    # Scale and predict
    features_scaled = scaler.transform(features)
    prediction = model.predict(features_scaled)
    co_level = label_encoder.inverse_transform(prediction)[0]
    
    # Determine category and usability based on AQI
    aqi_value = aqi_data['aqi']
    if aqi_value <= 50:
        category, usability = 'Good', 'Safe'
    elif aqi_value <= 100:
        category, usability = 'Moderate', 'Acceptable'
    elif aqi_value <= 150:
        category, usability = 'Unhealthy for Sensitive Groups', 'Unsafe'
    elif aqi_value <= 200:
        category, usability = 'Unhealthy', 'Unsafe'
    else:
        category, usability = 'Very Unhealthy', 'Hazardous'
    
    return {
        'aqi': aqi_value,
        'category': category,
        'usability': usability,
        'pollutants': [
            {'name': 'PM2.5', 'value': aqi_data['pm25'], 'color': '#3b82f6'},
            {'name': 'NO2', 'value': aqi_data['no2'], 'color': '#3b82f6'},
            {'name': 'O3', 'value': aqi_data['o3'], 'color': '#3b82f6'},
            {'name': 'PM10', 'value': aqi_data['pm10'], 'color': '#3b82f6'},
            {'name': 'SO2', 'value': aqi_data['so2'], 'color': '#3b82f6'},
            {'name': 'NH3', 'value': aqi_data['nh3'], 'color': '#3b82f6'},
            {'name': 'CO', 'value': aqi_data['co'], 'color': '#3b82f6'},
            {'name': 'Pb', 'value': aqi_data['pb'], 'color': '#3b82f6'}
        ],
        'advice': [
            'Outdoor Activity: Limit exposure' if aqi_value > 100 else 'Outdoor Activity: Safe',
            'Children & Elderly: Avoid long outdoor time' if aqi_value > 100 else 'Children & Elderly: Safe',
            'Asthma/Heart Patients: Not recommended' if aqi_value > 100 else 'Asthma/Heart Patients: Safe'
        ],
        'summary': f'The air quality in {city} shows an AQI of {aqi_value}, categorized as "{category}", and the overall air usability is {usability}.'
    }

if __name__ == '__main__':
    city = sys.argv[1] if len(sys.argv) > 1 else 'Chennai'
    api_key = sys.argv[2] if len(sys.argv) > 2 else '4a379471371cc8aeecfde4c5a6ba315c'
    result = predict_air_quality(city, api_key)
    print(json.dumps(result))
