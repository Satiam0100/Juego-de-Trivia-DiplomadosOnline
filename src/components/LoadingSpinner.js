import React from 'react';
import '../styles/components.css';

const LoadingSpinner = ({ message = "Loading...", submessage = "Please wait" }) => {
    return (
    <div className="loading-spinner">
    <div className="spinner"></div>
    <div className="loading-message">{message}</div>
    <div className="loading-submessage">{submessage}</div>
    </div>
);
};

export default LoadingSpinner;