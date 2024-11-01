// IdentificationDocs.js

import React, { useEffect, useState } from "react";
import AppNavbar from "../../components/Navbar";
import "./IdentificationDocs.css"; // Import custom CSS file
import { Row, Col, Card } from "react-bootstrap";
import { IoIosArrowBack } from "react-icons/io";
import toast, { Toaster } from "react-hot-toast";
import { connect } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { GETCUSTOMERDETAILSYAPI } from "../../stores/apicalls";
import LoadingSpinner from "../../components/LoadingSpinner";
import { useAuth } from "../../Contexts/AuthContext";

function IdentificationDocs(userDetail) {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const [loader, setLoader] = useState(false);
  const [custDetails, setCustDetails] = useState({});

  useEffect(() => {
    const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
    console.log("isLoggedIn", isLoggedIn);
    if (!isLoggedIn) {
      navigate("/login"); // Redirect to login if not logged in
    }
    CustomerDetailsFunc();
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
          console.log("@34343", updatedCompDetails.ImgIdBack);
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
    const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
    const AGENT_GID = sessionStorage.getItem("AGENT_GID");
    const COMPANY_GID = sessionStorage.getItem("COMPANY_GID");
    const CUSTOMER_GID = sessionStorage.getItem("CUSTOMER_GID");
    const LOGIN_ID = sessionStorage.getItem("LOGIN_ID");
    const Email = sessionStorage.getItem("Email");
    const ROW_ID_GID = sessionStorage.getItem("ROW_ID_GID");

    setLoader(true);
    // Call your API function
    GETCUSTOMERDETAILSYAPI(
      {
        ...{
          Email: Email,
          ROW_ID_GID: ROW_ID_GID,
        },
      },
      CustomerDetailsResponseHandler
    );
  };

  const goBack = () => {
    window.history.back();
  };

  const handlePdfView = () => {
    // Check if custDetails has the ImgIdProof URL
    if (custDetails.ImgIdProof !== "") {
      // Open the PDF URL in a new window
      window.open(custDetails.ImgIdProof);
    } else {
      // Handle case where ImgIdProof is not available
      toast.error("Proof of Document not available");
      // Optionally, you can display a message to the user
      // alert('PDF URL not available');
    }
  };

  return (
    <div>
      <AppNavbar />
      {loader ? (
        <div className="spinner-container">
          <LoadingSpinner /> {/* Show spinner while loading */}
        </div>
      ) : (
        <div className="container">
          <Row className="mb-3 align-items-center">
            <Col>
              <h2>
                <IoIosArrowBack onClick={goBack} /> Identification Documents
              </h2>
            </Col>
          </Row>
          <Card style={{ padding: 20 }}>
            <div className="images-row">
              {/* Images */}
              <div className="images-container">
                <img src={custDetails.ImgSelfie} alt="Selfie" />
              </div>
              <div
                className="images-container"
                style={{ alignContent: "center" }}
              >
                <img src={custDetails.ImgIdFront} alt="ID Front" />
              </div>
              {custDetails.ImgIdBack ? (
                <div
                  className="images-container"
                  style={{ alignContent: "center" }}
                >
                  <img src={custDetails.ImgIdBack} alt="ID Back" />
                </div>
              ) : null}
            </div>
            <div className="text-center mt-4">
              <button className="appointment-button" onClick={handlePdfView}>
                View PDF
              </button>
            </div>
          </Card>
        </div>
      )}
      <Toaster position="top-center" /> {/* Toast position */}
    </div>
  );
}

const mapStateToProps = (state) => {
  return {
    userDetail: state.USER_DETAIL,
  };
};

export default connect(mapStateToProps)(IdentificationDocs);
