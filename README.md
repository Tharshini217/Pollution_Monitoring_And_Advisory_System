# Intelligent Pollution Detection Platform

A comprehensive environmental monitoring platform with ML-powered pollution detection for air, water, soil, and noise.

## Project Structure

\`\`\`
├── app/                      # Next.js app directory
│   ├── api/                 # API routes (TypeScript)
│   │   ├── air/route.ts
│   │   ├── water/route.ts
│   │   ├── soil/route.ts
│   │   └── noise/route.ts
│   ├── air/page.tsx         # Air quality monitoring
│   ├── water/page.tsx       # Water quality analysis
│   ├── soil/page.tsx        # Soil analysis
│   └── noise/page.tsx       # Noise pollution detection
├── api-python/              # Python prediction scripts
│   ├── air-predict.py
│   ├── water-predict.py
│   ├── soil-predict.py
│   └── noise-predict.py
├── scripts/                 # Python training scripts
│   ├── train-air-model.py
│   ├── water-pollution-train.py
│   ├── soil-pollution-train.py
│   └── noise-pollution-train.py
├── models/                  # Trained ML models (generated)
│   ├── air_model.pkl
│   ├── air_scaler.pkl
│   ├── air_label_encoder.pkl
│   ├── water_model.pkl
│   ├── soil_model.pkl
│   └── noise_model.pkl
└── datasets/                # Training data (add your CSV files here)
    ├── air_quality.csv
    ├── water_quality.csv
    ├── soil_data.csv
    └── noise_data.csv
\`\`\`

## Setup Instructions

### 1. Install Dependencies

**Node.js dependencies:**
\`\`\`bash
npm install
\`\`\`

**Python dependencies:**
\`\`\`bash
pip install pandas numpy scikit-learn librosa requests pillow
\`\`\`

### 2. Prepare Your Datasets

Your datasets are already in the `datasets/` folder:
- `air_quality.csv` - Air quality data with pollutant levels and CO_level target
- `water_quality.csv` - Water quality parameters
- `soil_data.csv` - Soil composition data
- `noise_data.csv` - Audio features and sound classifications

### 3. Train ML Models

**For Air Pollution (using your dataset):**
\`\`\`bash
python3 scripts/train-air-model.py
\`\`\`

This will:
- Load your air_quality.csv dataset
- Handle missing values (marked as -200)
- Train a RandomForest model on pollutant features
- Save model artifacts: air_model.pkl, air_scaler.pkl, air_label_encoder.pkl

**For other pollution types:**
\`\`\`bash
python3 scripts/water-pollution-train.py
python3 scripts/soil-pollution-train.py
python3 scripts/noise-pollution-train.py
\`\`\`

### 4. Set Environment Variables

Add your AQICN API key to the Vars section in the v0 sidebar:
- `AQICN_API_KEY` = `4a379471371cc8aeecfde4c5a6ba315c` (or your own key)

### 5. Run the Application

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

### Air Quality Monitoring
- Real-time AQI data from AQICN API using your API key
- 8 pollutant tracking (PM2.5, NO2, O3, PM10, SO2, NH3, CO, Pb)
- ML-based CO level prediction using your trained model
- Health recommendations based on AQI levels
- City-based search with instant results

### Water Quality Analysis
- Image-based water sample analysis
- pH and turbidity measurement
- Potability prediction
- Usage recommendations (drinking, irrigation, cooking)

### Soil Analysis
- Soil composition analysis
- Nutrient level tracking (N, P, K)
- Suitability assessment for farming/construction
- Heavy metal detection

### Noise Pollution Detection
- Audio file upload or recording
- Sound classification using ML
- Noise level estimation
- Safety advisory for different age groups

## API Endpoints

- `POST /api/air` - Analyze air quality for a city (requires city name)
- `POST /api/water` - Analyze water sample image
- `POST /api/soil` - Analyze soil sample image
- `POST /api/noise` - Analyze audio file

## Technologies

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Python
- **ML**: scikit-learn, RandomForest, librosa
- **UI**: shadcn/ui, Recharts
- **Data**: AQICN API for real-time air quality data

## Air Pollution ML Pipeline

The air pollution module uses your dataset to train a RandomForest classifier:

1. **Training**: `train-air-model.py` loads your air_quality.csv, preprocesses data, and trains the model
2. **Prediction**: `air-predict.py` fetches real-time AQI data and makes predictions
3. **API**: `/api/air` route spawns the Python script and returns results to the frontend

## Notes

- The Python scripts use `python3` by default. Adjust if needed.
- For production, add proper error handling and API key management.
- The noise recording feature requires browser audio API implementation.
- Image analysis uses simplified CV - enhance with actual computer vision models for production.
- Make sure to train the air model first before using the air quality monitoring feature.
