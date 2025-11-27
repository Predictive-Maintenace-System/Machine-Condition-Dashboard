import { useEffect, useState } from 'react';
import { fetchForecastData } from '../services/api';

const useForecast = () => {
    const [forecastData, setForecastData] = useState([]);
    const [alerts, setAlerts] = useState({});
    const [metadata, setMetadata] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getForecastData = async () => {
            try {
                const data = await fetchForecastData();
                console.log('useForecast - Raw data from API:', data); // Debug
                console.log('useForecast - Forecast array:', data.forecast); // Debug
                
                setForecastData(data.forecast);
                setAlerts(data.alerts);
                setMetadata(data.metadata);
                setLoading(false);
            } catch (err) {
                console.error('useForecast - Error:', err);
                setError(err.message);
                setLoading(false);
            }
        };

        getForecastData();
        const intervalId = setInterval(getForecastData, 180000); // Fetch every 3 minutes

        return () => clearInterval(intervalId); // Cleanup on unmount
    }, []);

    return { forecastData, alerts, metadata, loading, error };
};

export default useForecast;