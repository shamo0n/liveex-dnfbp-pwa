// Step2.js
import React from 'react';

const Step2 = ({ formData, handleInputChange }) => {
  return (
    <div className="step">
      <h3>Select ID Type</h3>
      <label htmlFor="idType">ID Type*:</label>
      <select
        id="idType"
        name="idType"
        value={formData.idType}
        onChange={handleInputChange}
        required
      >
        <option value="">Select ID Type</option>
        <option value="01">Passport</option>
        <option value="02">Emirates ID</option>
      </select>
    </div>
  );
};

export default Step2;
