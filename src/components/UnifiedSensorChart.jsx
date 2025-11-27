import React, { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    TimeScale,
} from 'chart.js';
import 'chartjs-adapter-date-fns';
import useSensorData from '../hooks/useSensorData';
import useForecast from '../hooks/useForecast';
import { chartConfig, FEATURE_NAMES, SENSOR_COLORS, FORECAST_COLORS } from '../utils/chartConfig';

// Register Chart.js components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    TimeScale
);

const UnifiedSensorChart = ({ selectedFeature = 'temp_body' }) => {
    const { sensorData, loading: loadingSensorData, error: sensorError } = useSensorData();
    const { forecastData, loading: loadingForecastData, error: forecastError } = useForecast();

    // Add this debug log
    console.log('Forecast Data:', forecastData);
    console.log('Sensor Data:', sensorData);

    const loading = loadingSensorData || loadingForecastData;
    const error = sensorError || forecastError;

    // Prepare chart data
    const chartData = useMemo(() => {
        if (!sensorData.length) {
            return { labels: [], datasets: [] };
        }

        // Real-time sensor data
        const sensorPoints = sensorData.map(point => ({
            x: new Date(point.timestamp),
            y: point[selectedFeature]
        }));

        // Forecast data
        const forecastPoints = forecastData.map(point => ({
            x: new Date(point.timestamp),
            y: point[selectedFeature]
        }));

        const datasets = [
            {
                label: `Real-time ${selectedFeature}`,
                data: sensorPoints,
                borderColor: SENSOR_COLORS[selectedFeature].line,
                backgroundColor: SENSOR_COLORS[selectedFeature].fill,
                borderWidth: 2,
                pointRadius: 1,
                pointHoverRadius: 5,
                fill: true,
                tension: 0.1,
            }
        ];

        // Add forecast dataset if available
        if (forecastPoints.length > 0) {
            datasets.push({
                label: `Forecast ${selectedFeature}`,
                data: forecastPoints,
                borderColor: FORECAST_COLORS[selectedFeature].line,
                backgroundColor: FORECAST_COLORS[selectedFeature].fill,
                borderWidth: 2,
                borderDash: [5, 5],
                pointRadius: 2,
                pointHoverRadius: 5,
                fill: true,
                tension: 0.1,
            });
        }

        return { datasets };
    }, [sensorData, forecastData, selectedFeature]);

    if (loading) {
        return (
            <div className="chart-container" style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p>Loading sensor data...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="chart-container" style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p style={{ color: 'red' }}>Error: {error.message || error}</p>
            </div>
        );
    }

    if (!sensorData.length) {
        return (
            <div className="chart-container" style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p>No sensor data available</p>
            </div>
        );
    }

    return (
        <div className="chart-container" style={{ height: '400px', padding: '20px' }}>
            <Line data={chartData} options={chartConfig} />
        </div>
    );
};

export default UnifiedSensorChart;
