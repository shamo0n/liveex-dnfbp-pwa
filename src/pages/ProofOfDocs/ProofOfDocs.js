import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { Container, Card, Row, Col } from "react-bootstrap";
import { IoIosArrowBack } from "react-icons/io";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "../../components/LoadingSpinner";
import { useAuth } from "../../Contexts/AuthContext";
import { FaFilePdf } from "react-icons/fa";
import {
  Input,
  Label,
  StyledBTN,
  StyledSelect,
  UploadContainer,
  UploadLabel,
} from "../PersonalInformation/PersonalInformationStyle";
import AppNavbar from "../../components/Navbar";
import {
  GETCUSTOMERDETAILSYAPI,
  SAVEDOCONVERIFYAPI,
} from "../../stores/apicalls";

function ProofOfDocs({ userDetail }) {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const [loader, setLoader] = useState(false);
  const [remarks, setRemarks] = useState("");
  const [custDetails, setCustDetails] = useState({});
  const [dropdownValue, setDropdownValue] = useState("");
  const [dropdownLabel, setDropdownLabel] = useState("");
  const [selectedDocBase64, setSelectedDocBase64] = useState("");
  const [selectedProofDocument, setSelectedProofDocument] = useState(null);

  const dropoptions = [
    { value: "9", label: "BANK STATEMENT" },
    { value: "10", label: "CAR INSURANCE" },
    { value: "11", label: "TAX INVOICE" },
    { value: "12", label: "UTILITY INVOICE" },
    { value: "13", label: "MORTGAGE STATEMENT" },
    { value: "14", label: "SALARY SLIP" },
  ];

  useEffect(() => {
    const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      navigate("/login"); // Redirect to login if not logged in
    }
  }, [isLoggedIn, navigate]);

  const CustomerDetailsResponseHandler = async (res) => {
    if (!res) {
      setLoader(false);
    } else {
      try {
        const data = res.responseBody.children;

        if (data) {
          let updatedCompDetails = {};
          data.forEach((element) => {
            updatedCompDetails[element.name] = element.value;
          });
          setCustDetails(updatedCompDetails);
        }
      } catch (error) {
        console.error("Error handling response:", error);
      } finally {
        setLoader(false);
      }
    }
  };

  const CustomerDetailsFunc = async () => {
    setLoader(true);
    GETCUSTOMERDETAILSYAPI(
      {
        Email: userDetail.Email,
        ROW_ID_GID: userDetail.ROW_ID_GID,
      },
      CustomerDetailsResponseHandler
    );
  };

  const DocTypeAPIHandler = (res) => {
    if (!res) {
      // setLoader(false);
    } else {
      try {
        const data = res.responseBody?.children?.[4];
        console.log(data);

        if (data && data.children) {
          const docTypeList = data.children;
          const docTypesLi = docTypeList
            .map((countryData) => {
              const nameElement = countryData.children.find(
                (element) => element.name === "Name1"
              );
              const idElement = countryData.children.find(
                (element) => element.name === "Id"
              );

              if (nameElement && idElement) {
                return {
                  [nameElement.value]: idElement.value,
                };
              } else {
                console.warn(
                  "Missing expected elements in countryData:",
                  countryData
                );
                return null;
              }
            })
            .filter((item) => item !== null); // Remove any null entries

          console.log("DOCTYPE", docTypesLi);
          // setItems(docTypesLi);
        } else {
          console.warn("data or data.children is not defined:", data);
        }
      } catch (error) {
        console.error("Error handling response:", error);
      }
    }
  };

  const SaveDocVerifyResponseHandler = async (res) => {
    console.log("ERROR");
    console.log(res.responseBody);
    let ErrorMsg = res.responseBody.children[0];
    let ErrorMsgV = res.responseBody.children[2];
    console.log("ErorMsg");
    console.log(ErrorMsg.value);
    console.log(ErrorMsgV.value);
    if (ErrorMsg.value !== "false") {
      setLoader(false);
      toast.error(ErrorMsgV.value);
    } else {
      let data = res.responseBody.children[2];
      if (data) {
        console.log("Msg DET");
        setLoader(false);
        toast.success("Your document has been successfully submitted.");
        setTimeout(() => {
          navigate(-1); // Equivalent to history.goBack()
        }, 3000);
      }
    }
  };

  const SaveDocVerifyFunc = async () => {
    setLoader(true);
    console.log("value@2", dropdownValue);
    if (!dropdownValue || dropdownValue.length === 0) {
      setLoader(false);
      toast.error("Please provide document type");
    } else if (remarks === "" || remarks === undefined) {
      setLoader(false);
      toast.error("Please provide remarks");
    } else if (!selectedProofDocument) {
      setLoader(false);
      toast.error("Please select document for upload!");
    } else {
      SAVEDOCONVERIFYAPI(
        {
          CUSTOMER_GID: userDetail.ROW_ID_GID,
          Email: userDetail.Email,
          PageName: "CUSTOMER_DOC_UPLOAD",
          TypeId: dropdownValue,
          TypeName: dropdownLabel,
          DocTypeId: dropdownValue,
          DocTypeName: dropdownLabel,
          Base64: selectedDocBase64,
          Name: selectedProofDocument.name,
          Remarks: remarks,
        },
        SaveDocVerifyResponseHandler
      );
    }
  };

  const handleDropdownChange = (e) => {
    const selectedValue = e.target.value;
    setDropdownValue(selectedValue);

    const selectedOption = dropoptions.find(
      (option) => option.value === selectedValue
    );
    if (selectedOption) {
      setDropdownLabel(selectedOption.label);
    }
  };

  const handleProofDocumentChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result;
        const { base64Data } = extractMIMETypeAndBase64(dataUrl);
        setSelectedDocBase64(base64Data);
        setSelectedProofDocument(file);
      };
      reader.readAsDataURL(file);
    }
  };

  const extractMIMETypeAndBase64 = (dataUrl) => {
    const [_, base64Data] = dataUrl.split(",");
    return { base64Data };
  };

  const goBack = () => {
    window.history.back();
  };

  const handlePdfView = () => {
    // Handle PDF view
  };

  return (
    <div>
      <AppNavbar />

      <Container className="mt-4">
        <Row className="mb-3 align-items-center">
          <Col>
            <h2>
              <IoIosArrowBack onClick={goBack} /> Proof Of Documents
            </h2>
          </Col>
        </Row>
        {loader ? (
          <LoadingSpinner />
        ) : (
          <Card>
            <div className="row">
              <div className="col-md-4">
                <div>
                  <UploadContainer>
                    <UploadLabel
                      htmlFor="proofDocument"
                      style={{ width: "90px" }}
                    >
                      <Input
                        type="file"
                        id="proofDocument"
                        name="proofDocument"
                        accept="application/pdf"
                        onChange={handleProofDocumentChange}
                        style={{ display: "none" }}
                      />
                      <div className="upload-content">
                        <FaFilePdf />
                        <h5 className="my-3">Upload</h5>
                      </div>
                    </UploadLabel>
                  </UploadContainer>
                  {selectedProofDocument && (
                    <div>
                      <p>Selected Document: {selectedProofDocument.name}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="col-md-4">
                <div>
                  <div className="form-group">
                    <Label htmlFor="dropdown">Document Type:</Label>
                    <StyledSelect
                      className="form-control"
                      id="dropdown"
                      name="dropdown"
                      value={dropdownValue}
                      onChange={handleDropdownChange}
                    >
                      <option value="" disabled>
                        Select Document Type
                      </option>
                      {dropoptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </StyledSelect>
                  </div>
                  <div className="form-group">
                    <Label htmlFor="remarks">Remarks:</Label>
                    <Input
                      type="text"
                      placeholder="add your remarks here.."
                      className="form-control"
                      id="remarks"
                      name="remarks"
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div
              className="row"
              style={{ margin: "20px", flexDirection: "row" }}
            >
              {/* <div className="col-md-3" style={{ width: "300px" }}>
              <div className="form-outline">
                <StyledBTN
                  onClick={() => {}}
                  className="btn btn-outline-danger btn-block"
                  data-mdb-ripple-color="#000000"
                >
                  S k i p
                </StyledBTN>
              </div>
            </div> */}
              <div className="col-md-3">
                <div className="form-outline">
                  <StyledBTN
                    onClick={() => SaveDocVerifyFunc()}
                    className="btn btn-outline-danger btn-block"
                    data-mdb-ripple-color="#000000"
                  >
                    Submit
                  </StyledBTN>
                </div>
              </div>
            </div>
          </Card>
        )}
        <Toaster position="top-center" /> {/* Toast position */}
      </Container>
    </div>
  );
}

const mapStateToProps = (state) => {
  return {
    userDetail: state.USER_DETAIL,
  };
};

export default connect(mapStateToProps)(ProofOfDocs);
