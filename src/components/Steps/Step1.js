// Step1.js
import React from 'react';

const Step1 = ({ formData, handleInputChange }) => {
  return (
    <div className="step">
      <h3>Select Customer Type</h3>
      <label htmlFor="customerType">Customer Type*:</label>
      <select
        id="customerType"
        name="customerType"
        value={formData.customerType}
        onChange={handleInputChange}
        required
      >
        <option value="">Select Customer Type</option>
        <option value="natural">Natural Person</option>
        <option value="legal">Legal Entities</option>
      </select>
    </div>
  );
};

export default Step1;
