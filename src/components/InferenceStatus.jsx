import React, { useEffect, useState } from 'react';
import { fetchInferenceStatus } from '../services/api';

const InferenceStatus = () => {
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getStatus = async () => {
            try {
                const response = await fetchInferenceStatus();
                setStatus(response.data);
            } catch (err) {
                setError('Failed to fetch inference status');
            } finally {
                setLoading(false);
            }
        };

        getStatus();
        const interval = setInterval(getStatus, 30000); // Refresh every 30 seconds

        return () => clearInterval(interval); // Cleanup on unmount
    }, []);

    if (loading) {
        return <div>Loading inference status...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h2>Inference Status</h2>
            <p>Status: {status.status}</p>
            <p>Inference Interval: {status.inference_interval_seconds} seconds</p>
            <p>Total Inferences Run: {status.total_inferences_run}</p>
            <p>Last Inference Time: {status.last_inference_time}</p>
            <p>Next Inference Time: {status.next_inference_time}</p>
            <p>Has Prediction: {status.has_prediction ? 'Yes' : 'No'}</p>
        </div>
    );
};

export default InferenceStatus;