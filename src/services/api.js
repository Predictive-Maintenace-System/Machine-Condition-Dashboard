import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

// Fetch buffer data (160 points for lookback window)
export const fetchSensorBuffer = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/sensor/buffer`);
        return response.data.data || [];
    } catch (error) {
        console.error("Error fetching sensor buffer:", error);
        throw error;
    }
};

// Fetch latest prediction with forecast
export const fetchForecastData = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/inference/last-prediction`);
        const result = response.data;
        
        console.log('API Response:', result); // Debug log
        console.log('Forecast predictions:', result.forecast?.predictions); // Debug log
        console.log('First prediction item:', result.forecast?.predictions?.[0]); // Debug log
        
        if (result.status === 'success' && result.forecast) {
            return {
                forecast: result.forecast.predictions || [], // Array of forecast points with timestamps
                alerts: result.alerts || {},
                metadata: {
                    forecast_horizon: result.forecast.forecast_horizon,
                    num_features: result.forecast.num_features,
                    inference_count: result.inference_count,
                    timestamp: result.timestamp
                }
            };
        }
        return { forecast: [], alerts: {}, metadata: {} };
    } catch (error) {
        console.error("Error fetching forecast data:", error);
        throw error;
    }
};

// Fetch inference status
export const fetchInferenceStatus = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/inference/status`);
        return response.data;
    } catch (error) {
        console.error("Error fetching inference status:", error);
        throw error;
    }
};