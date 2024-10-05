// Step3.js
import React from "react";
import {
  UploadContainer,
  UploadLabel,
  Input,
  ValidationMessage,
  StyledFaIdCard,
} from "./YourStyledComponents"; // Replace with your actual styled components imports
import { FaTimesCircle, FaCheckCircle } from "react-icons/fa";

const Step3 = ({
  formData,
  handleUploadFileChange,
  handleIDBACKuploadFileChange,
  selectedIDFrontCroppedImage,
  selectedIDBackImage,
}) => {
  return (
    <>
      {formData.idType === "02" ? (
        <div className="row justify-content-center">
          <h3>Select Emirates ID</h3>
          <div className="col-md-4">
            <div className="card-body text-center">
              <UploadContainer>
                <UploadLabel htmlFor="idFrontStep3" className="img-thumbnail">
                  <Input
                    type="file"
                    id="idFrontStep3"
                    name="idFrontStep3"
                    capture="environment"
                    accept="image/*"
                    onChange={handleUploadFileChange}
                    style={{ display: "none" }}
                    disabled={!!selectedIDFrontCroppedImage}
                  />
                  <div className="upload-content">
                    <StyledFaIdCard />
                    <h5 className="my-3">ID Front</h5>
                  </div>
                </UploadLabel>
              </UploadContainer>
              {selectedIDFrontCroppedImage ? (
                <img
                  src={selectedIDFrontCroppedImage}
                  alt="Selected ID Front"
                  className="id-preview"
                />
              ) : (
                <ValidationMessage valid={false}>
                  NOT VERIFIED
                  <FaTimesCircle className="icon-failed" />
                </ValidationMessage>
              )}
              {selectedIDFrontCroppedImage && (
                <ValidationMessage valid={true}>
                  ID Front Verified
                  <FaCheckCircle className="icon-success" />
                </ValidationMessage>
              )}
            </div>
          </div>

          <div className="col-md-4">
            <div className="card-body text-center">
              <UploadContainer>
                <UploadLabel htmlFor="idBackStep3" className="img-thumbnail">
                  <Input
                    type="file"
                    id="idBackStep3"
                    name="idBackStep3"
                    capture="environment"
                    accept="image/*"
                    onChange={
                      selectedIDFrontCroppedImage
                        ? handleIDBACKuploadFileChange
                        : () => alert("Please upload ID Front first")
                    }
                    style={{ display: "none" }}
                    disabled={!!selectedIDBackImage}
                  />
                  <div className="upload-content">
                    <StyledFaIdCard />
                    <h5 className="my-3">ID Back</h5>
                  </div>
                </UploadLabel>
              </UploadContainer>
              {selectedIDBackImage ? (
                <img
                  src={selectedIDBackImage}
                  alt="Selected ID Back"
                  className="id-preview"
                />
              ) : (
                <ValidationMessage valid={false}>
                  NOT VERIFIED
                  <FaTimesCircle className="icon-failed" />
                </ValidationMessage>
              )}
              {selectedIDBackImage && (
                <ValidationMessage valid={true}>
                  ID Back Verified
                  <FaCheckCircle className="icon-success" />
                </ValidationMessage>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="row justify-content-center">
          <h3>Select Passport</h3>
          <div className="col-md-4">
            <div className="card-body text-center">
              <UploadContainer>
                <UploadLabel htmlFor="idFrontStep3" className="img-thumbnail">
                  <Input
                    type="file"
                    id="idFrontStep3"
                    name="idFrontStep3"
                    capture="environment"
                    accept="image/*"
                    onChange={handleUploadFileChange}
                    style={{ display: "none" }}
                    disabled={!!selectedIDFrontCroppedImage}
                  />
                  <div className="upload-content">
                    <StyledFaIdCard />
                    <h5 className="my-3">Front</h5>
                  </div>
                </UploadLabel>
              </UploadContainer>
              {selectedIDFrontCroppedImage ? (
                <img
                  src={selectedIDFrontCroppedImage}
                  alt="Selected ID Front"
                  className="id-preview"
                />
              ) : (
                <ValidationMessage valid={false}>
                  NOT VERIFIED
                  <FaTimesCircle className="icon-failed" />
                </ValidationMessage>
              )}
              {selectedIDFrontCroppedImage && (
                <ValidationMessage valid={true}>
                  Front Verified
                  <FaCheckCircle className="icon-success" />
                </ValidationMessage>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Step3;
