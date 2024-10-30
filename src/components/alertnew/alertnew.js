// alertnew.js
import React from 'react';
import './alertnew.css';

const alertnew = ({ type, message, onClose }) => {
  return (
    <div className={`custom-alert ${type}`}>
      <span className="custom-alert-message">{message}</span>
      <button className="custom-alert-close" onClick={onClose}>
        &times;
      </button>
    </div>
  );
};

export default alertnew;
