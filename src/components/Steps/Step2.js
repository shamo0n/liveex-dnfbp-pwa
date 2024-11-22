import React from "react";
import PropTypes from "prop-types";

const Step2 = ({
  formData,
  errors,
  handleInputChange,
  uaeStatesList,
  trIdentifiertypeINDList,
  identifierType,
}) => {
  return (
    <div className="step">
      {formData.customerType === "legal" && (
        <div className="row">
          <h3>Select UAE State</h3>
          <label htmlFor="uaeState">Please select the UAE state</label>
          <select
            id="uaeState"
            name="uaeState"
            value={formData.uaeState}
            onChange={handleInputChange}
            required
          >
            <option value="">Select UAE State</option>
            {uaeStatesList.map((state) => (
              <option key={state.code} value={state.code}>
                {state.name}
              </option>
            ))}
          </select>
          {errors.uaeState && <p style={{ color: "red" }}>{errors.uaeState}</p>}
        </div>
      )}

      {/* Show ID Type dropdown only if a UAE state has been selected */}
      {formData.uaeState && (
        <div className="row">
          <h3>ID Type ?</h3>
          <label htmlFor="idType">Please select the ID type you want.</label>
          {formData.customerType === "natural" ? (
            <select
              id="idType"
              name="idType"
              value={formData.idType}
              onChange={handleInputChange}
              required
            >
              <option value="">Select ID Type</option>
              {trIdentifiertypeINDList.map((idTypes) => (
                <option
                  key={idTypes.ROW_ID._text}
                  value={idTypes.ROW_ID._text}
                >
                  {idTypes.IDType._text}
                </option>
              ))}
            </select>
          ) : (
            <select
              id="idType"
              name="idType"
              value={formData.idType}
              onChange={handleInputChange}
              required
            >
              <option value="">Select ID Type</option>
              {identifierType.map((idTypes) => (
                <option
                  key={idTypes.ROW_ID._text}
                  value={idTypes.ROW_ID._text}
                >
                  {idTypes.IDType._text}
                </option>
              ))}
            </select>
          )}
          {errors.idType && <p style={{ color: "red" }}>{errors.idType}</p>}
        </div>
      )}
    </div>
  );
};

Step2.propTypes = {
  formData: PropTypes.object.isRequired,
  errors: PropTypes.object.isRequired,
  handleInputChange: PropTypes.func.isRequired,
  uaeStatesList: PropTypes.array.isRequired,
  trIdentifiertypeINDList: PropTypes.array.isRequired,
  identifierType: PropTypes.array.isRequired,
};

export default Step2;
