import React from 'react';
import './CustomAlert.css'; // For styling the modal

const CustomAlert = ({ title, message, onConfirm, onCancel, isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="custom-alert-overlay">
      <div className="custom-alert">
        <h2>{title}</h2>
        <p>{message}</p>
        <div className="button-container">
          <button className="cancel-button" onClick={onCancel}>Cancel</button>
          <button className="confirm-button" onClick={onConfirm}>Submit</button>
        </div>
      </div>
    </div>
  );
};

export default CustomAlert;
