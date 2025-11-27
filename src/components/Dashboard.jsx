import React, { useState } from 'react';
import UnifiedSensorChart from './UnifiedSensorChart';
import AlertPanel from './AlertPanel';
import InferenceStatus from './InferenceStatus';
import useForecast from '../hooks/useForecast';
import { FEATURE_NAMES } from '../utils/chartConfig';
import '../styles/index.css';

const Dashboard = () => {
    const [selectedFeature, setSelectedFeature] = useState('temp_body');
    const { alerts, metadata } = useForecast();

    // Convert alerts object to array format for AlertPanel
    const alertsArray = alerts.at_risk_features 
        ? alerts.at_risk_features.map(feature => ({
            message: `${feature.replace('_', ' ').toUpperCase()} - Risk Detected`,
            status: 'warning'
        }))
        : [{
            message: alerts.message || 'System Normal',
            status: alerts.status === 'alert' ? 'warning' : 'success'
        }];

    return (
        <div className="container">
            <h1>Machine Condition Monitoring Dashboard</h1>
            
            <div style={{ marginBottom: '20px' }}>
                <label htmlFor="feature-select" style={{ marginRight: '10px', fontWeight: 'bold' }}>
                    Select Sensor:
                </label>
                <select 
                    id="feature-select"
                    value={selectedFeature} 
                    onChange={(e) => setSelectedFeature(e.target.value)}
                    style={{ padding: '8px', fontSize: '14px', borderRadius: '4px' }}
                >
                    {FEATURE_NAMES.map(feature => (
                        <option key={feature} value={feature}>
                            {feature.replace('_', ' ').toUpperCase()}
                        </option>
                    ))}
                </select>
            </div>

            <div className="chart">
                <UnifiedSensorChart selectedFeature={selectedFeature} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
                <div className="panel">
                    <AlertPanel alerts={alertsArray} />
                </div>
                <div className="panel">
                    <InferenceStatus />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;