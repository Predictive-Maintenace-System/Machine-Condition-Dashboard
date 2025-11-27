// Chart.js configuration for time-series visualization
export const chartConfig = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
        mode: 'index',
        intersect: false,
    },
    plugins: {
        legend: {
            position: 'top',
            labels: {
                usePointStyle: true,
                padding: 15
            }
        },
        title: {
            display: true,
            text: 'Real-time Sensor Data & Forecast',
            font: {
                size: 16,
                weight: 'bold'
            }
        },
        tooltip: {
            callbacks: {
                title: function(context) {
                    const date = new Date(context[0].parsed.x);
                    return date.toLocaleString();
                }
            }
        }
    },
    scales: {
        x: {
            type: 'time',
            time: {
                unit: 'minute',
                displayFormats: {
                    minute: 'HH:mm',
                    hour: 'MMM d, HH:mm'
                }
            },
            title: {
                display: true,
                text: 'Time'
            }
        },
        y: {
            title: {
                display: true,
                text: 'Sensor Value'
            },
            beginAtZero: false
        }
    }
};

// Feature names for the 6 sensors
export const FEATURE_NAMES = [
    'temp_body',
    'temp_shaft',
    'vibration_x',
    'vibration_y',
    'vibration_z',
    'current'
];

// Color palette for different sensors
export const SENSOR_COLORS = {
    temp_body: { line: 'rgba(255, 99, 132, 1)', fill: 'rgba(255, 99, 132, 0.1)' },
    temp_shaft: { line: 'rgba(54, 162, 235, 1)', fill: 'rgba(54, 162, 235, 0.1)' },
    vibration_x: { line: 'rgba(255, 206, 86, 1)', fill: 'rgba(255, 206, 86, 0.1)' },
    vibration_y: { line: 'rgba(75, 192, 192, 1)', fill: 'rgba(75, 192, 192, 0.1)' },
    vibration_z: { line: 'rgba(153, 102, 255, 1)', fill: 'rgba(153, 102, 255, 0.1)' },
    current: { line: 'rgba(255, 159, 64, 1)', fill: 'rgba(255, 159, 64, 0.1)' }
};

// Forecast colors (dashed lines)
export const FORECAST_COLORS = {
    temp_body: { line: 'rgba(255, 99, 132, 0.6)', fill: 'rgba(255, 99, 132, 0.05)' },
    temp_shaft: { line: 'rgba(54, 162, 235, 0.6)', fill: 'rgba(54, 162, 235, 0.05)' },
    vibration_x: { line: 'rgba(255, 206, 86, 0.6)', fill: 'rgba(255, 206, 86, 0.05)' },
    vibration_y: { line: 'rgba(75, 192, 192, 0.6)', fill: 'rgba(75, 192, 192, 0.05)' },
    vibration_z: { line: 'rgba(153, 102, 255, 0.6)', fill: 'rgba(153, 102, 255, 0.05)' },
    current: { line: 'rgba(255, 159, 64, 0.6)', fill: 'rgba(255, 159, 64, 0.05)' }
};