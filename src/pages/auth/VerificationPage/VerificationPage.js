import React, { useContext, useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import "./VerificationPage.css";
import {
  GET_COMPANY_DETAILSAPI,
  SENT_MAILAPI,
  CHECK_CUSTOMER_BY_EMAIL_IIAPI,
} from "../../../stores/apicalls";
import toast, { Toaster } from "react-hot-toast";
import { useAuth, AuthContext } from "../../../Contexts/AuthContext";
import { connect } from "react-redux";
import LoadingSpinner from "../../../components/LoadingSpinner";

// VerificationPage Component
const VerificationPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { saveUserSession } = useContext(AuthContext);

  const [userInput, setUserInput] = useState({
    email: "",
    phoneNumber: "",
  });
  const [genOtp, setGenOtp] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [rowGid, setRowGid] = useState("");
  const [companyGid, setCompanyGid] = useState("");
  const [agenGid, setAgenGid] = useState("");
  const [loading, setLoading] = useState(false);

  const [isIdAvailable, setIsIdAvailable] = useState(null); // Initial state as null to indicate loading
  const {
    companyDetails,
    setCompanyDetails,
    setCsCoreSysID,
    csCoreSysID,
    setIsLoggedIn,
  } = useAuth();

  // Email validation function
  const emailValidator = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Phone number validation function (10 digits)
  const phoneValidator = (phoneNumber) => {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phoneNumber);
  };

  useEffect(() => {
    const newCSCoreSysID = generateCSCoreSysID();
    setCsCoreSysID(newCSCoreSysID);
  }, []);

  useEffect(() => {
    const checkUrlAndFetchDetails = async () => {
      try {
        // console.log("location.search:", location.search);
        const searchParams = new URLSearchParams(location.search); // Get URL search params
        // console.log("@USEsearchParams", searchParams);

        const id = searchParams.get("ID"); // Extract the `ID` parameter from the URL
        // console.log("@USEid", id);

        if (!id) {
          // console.log("ID not found in URL");
          setIsIdAvailable(false); // If no ID in the URL, mark as unavailable
        } else {
          // console.log("ID from URL:", id);
          // Split the `ID` value into `companyID` and `agentID`
          const [companyID, agentID] = id.split("?");
          // console.log("Company ID:", companyID);
          // console.log("Agent ID:", agentID);
          setCompanyGid(companyID);
          setAgenGid(agentID);
          if (!companyID || !agentID) {
            console.error("Missing companyID or agentID after splitting");
            setIsIdAvailable(false);
            return;
          }
          await fetchCompanyDetails(companyID, agentID);
          setIsIdAvailable(true); // ID found and details fetched
        }
      } catch (error) {
        console.error("Error fetching company details:", error);
      } finally {
        setLoading(false); // Set loading to false after checking URL
      }
    };

    checkUrlAndFetchDetails();
  }, [location.search]);

  const generateCSCoreSysID = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let id = "";

    for (let i = 0; i < 6; i++) {
      id += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    // Get the current date in YYYYMMDD format
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const day = String(currentDate.getDate()).padStart(2, "0");

    const datePart = `${year}${month}${day}`;

    // Combine the date with the random string
    return `${datePart}-${id}`;
  };
  const OTP = Math.floor(1000 + Math.random() * 9000).toString();

  // Handle the company details API call
  const fetchCompanyDetails = async (companyID, agentID) => {
    const body = {
      COMPANY_GID: companyID,
      AGENT_GID: agentID,
      Body: "",
    };

    try {
      await GET_COMPANY_DETAILSAPI(body, handleCompanyDetailsResponse);
    } catch (error) {
      console.error("Error fetching company details:", error);
      setIsIdAvailable(false); // Mark ID as unavailable if an error occurs
    }
  };

  // Handle the response from the company details API
  const handleCompanyDetailsResponse = (response) => {
    console.log("COMPANY DETAILS Response:", response);

    if (!response.success) {
      // console.log("API call failed.");
      setIsIdAvailable(false); // Mark ID as unavailable if the call fails
      return;
    }

    const { children } = response.responseBody;
    const isErrorMessage = children[1]?.value === "true";
    const message = children[2]?.value || "No message available";
    // console.log("@ERROR:", isErrorMessage);
    // console.log(message);

    if (isErrorMessage) {
      console.error(`Error: ${message}`);
      setIsIdAvailable(false); // Mark ID as unavailable on error
    } else {
      // console.log(`Success: ${message}`);
      setIsIdAvailable(true); // Mark ID as available on success
      setCompanyDetails({
        companyName: children[4]?.value || "N/A",
        companyCode: children[5]?.value || "N/A",
        email: children[9]?.value || "N/A",
        phone: children[10]?.value || "N/A",
        userlogin: children[15]?.value || "N/A",
        userpwd: children[16]?.value || "N/A",
      });
    }
  };

  // Handle the form submission for verification
  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    // Validate email and phone number
    if (!emailValidator(userInput.email)) {
      setErrorMessage("Please enter a valid email.");
      setLoading(false);
      return;
    }
    if (!phoneValidator(userInput.phoneNumber)) {
      setErrorMessage("Please enter a valid 10-digit phone number.");
      setLoading(false);
      return;
    }

    // Check if email exists before sending verification email
    try {
      setLoading(true);

      await getcustomeremail(userInput.email);
    } catch (error) {
      setErrorMessage(error.message || "Failed to send verification email.");
    } finally {
      setLoading(false);
    }
  };

  // Send verification email API call
  const sendVerificationEmail = async (email) => {
    // console.log("@SENDVERIFICATIONEMAILdetails", companyDetails);

    const CompanyCode = companyDetails.companyCode;
    const UserName = companyDetails.userlogin;
    const Password = companyDetails.userpwd;
    const ClientName = companyDetails.companyName;
    const Title = "Account Verification";
    const Subject = "Verify Your Account";
    const Body = "";
    const body = {
      CompanyCode,
      UserName,
      Password,
      Email: email,
      OTP,
      ClientName,
      Title,
      Subject,
      Body,
    };

    try {
      await SENT_MAILAPI(body, handleEmailResponse);
    } catch (error) {
      console.error("Error sending verification email:", error);
      throw error;
    }
  };

  // Handle the email API response
  const handleEmailResponse = (response) => {
    console.log("Email Response:", response);
    // console.log("@EMAILRESPONSE", response);

    if (!response.success) {
      toast.error("API call failed.");
      return;
    }

    const { children } = response.responseBody;
    const isErrorMessage = children[1]?.value === "true";
    const message = children[2]?.value || "No message available";
    // console.log("@EMAILRESPONSE", children[2]?.value);

    if (isErrorMessage) {
      toast.error(`Error: ${message}`);
      setLoading(false);
    } else {
      toast.success(`Success: ${message}`);
      setLoading(false);

      // Wait a short time to display the toast before navigating
      setTimeout(() => {
        setIsLoggedIn(true);
        navigate("/otp", {
          state: {
            email: userInput.email,
            phoneNumber: userInput.phoneNumber,
            OTP: OTP, // Pass the generated OTP
            isIdAvailable: isIdAvailable,
            ROW_ID_GID: rowGid,
          },
        });
      }, 2500);
    }
  };

  ///
  const getcustomeremail = async (email) => {
    // console.log("@getcustomeremail", companyDetails);

    const CompanyCode = companyDetails.companyCode;
    const UserName = companyDetails.userlogin;
    const Password = companyDetails.userpwd;

    const body = {
      CompanyCode,
      UserName,
      Password,
      strEmail: userInput.email,
    };

    try {
      await CHECK_CUSTOMER_BY_EMAIL_IIAPI(body, handlecustomeremail);
    } catch (error) {
      console.error("Error sending verification email:", error);
      throw error;
    }
  };

  // Handle the email API response
  const handlecustomeremail = (response) => {
    // console.log("Email Response:", response);

    if (!response.success) {
      toast.error("API call failed.");
      setLoading(false);
      return;
    }

    const { children } = response.responseBody;
    const MessageCode = children[0]?.value;
    const isErrorMessage = children[1]?.value;
    const message = children[2]?.value;
    const MessageDetails = children[3]?.value;
    const isExists = children[4]?.value;
    // const CORE_SYSTEM_ID = children[5]?.value;
    const ROW_ID_GID = children[5]?.value;
    const UID = children[7]?.value;
    const STATUS = children[5]?.value;

    // console.log(MessageCode);
    // console.log(isErrorMessage);
    // console.log(message);
    // console.log(MessageDetails);
    // console.log(isExists);
    // console.log(CORE_SYSTEM_ID);
    saveUserSession({
      ROW_ID_GID,
      companyGid,
      agenGid,
    });
    setRowGid(ROW_ID_GID);
    // console.log("@ROW", ROW_ID_GID);
    // console.log(UID);
    // console.log(STATUS);

    if (isExists === "true") {
      toast.error(`Error: ${message}`);
      setLoading(false);
    } else {
      setLoading(true);
      sendVerificationEmail(userInput.email);
    }
  };

  if (isIdAvailable === null) {
    // Display a loading spinner or message while waiting for the ID check
    return (
      <div className="container">
        <LoadingSpinner />
        <p>Loading, please wait...</p>
      </div>
    );
  } else if (isIdAvailable === false) {
    // var url = "/error?ID=" + id;
    return (
      <div className="container">
        <h1 className="title">Access Denied</h1>
        <p className="message">
          Oops! It seems that you don't have the necessary permissions to view
          this page.
        </p>
        <p className="instruction">Please ensure you have the correct URL.</p>
        <Link
          to="/verificationpage"
          className="link"
          onClick={(e) => {
            e.preventDefault(); // Prevent navigation
            window.location.reload(); // Refresh the page
          }}
        >
          Refresh the Page
        </Link>
      </div>
    );
  } else {
    return (
      <div className="verification-container">
        {loading && <LoadingSpinner />}
        <div className="verification-content">
          <div className="verification-card">
            <div className="welcome-card mobile-visible">
              <h2 className="welcome-text">Welcome to</h2>
              {/* <h1 className="app-name">AGENT</h1> */}
              <h1 className="app-name"> DIGITAL ONBOARDING</h1>
              <h1 className="comp-app-name">
                {companyDetails?.companyName || ""}
              </h1>{" "}
              <img
                src={require("../../../assets/images/onboardimg.png")}
                alt="Welcome Image"
                className="welcome-image"
              />
            </div>

            <form className="verification-form" onSubmit={handleVerify}>
              <div className="verification-wrapper">
                <p className="verification-subheader">
                  Fast, Simple, and Secure Onboarding
                </p>
                <h2 className="verification-header">Verify Your Account</h2>
                <p className="verification-subheader">
                  Please enter your email and phone number to verify.
                </p>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  className="form-control"
                  value={userInput.email}
                  onChange={(e) =>
                    setUserInput({ ...userInput, email: e.target.value })
                  }
                  required
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phoneNumber">Phone Number</label>
                <input
                  type="tel"
                  id="phoneNumber"
                  className="form-control"
                  value={userInput.phoneNumber}
                  onChange={(e) =>
                    setUserInput({ ...userInput, phoneNumber: e.target.value })
                  }
                  required
                  placeholder="Enter your phone number"
                />
              </div>

              {errorMessage && <p className="error-message">{errorMessage}</p>}
              {successMessage && (
                <p className="success-message">{successMessage}</p>
              )}

              <button
                type="submit"
                className="submit-button"
                aria-label="Submit form to verify account"
              >
                <img
                  src={require("../../../assets/images/submitbtn.png")}
                  alt="Submit"
                  className="submit-button-img"
                />
              </button>
            </form>
          </div>

          <div className="welcome-card desktop-visible">
            <h2 className="welcome-text">Welcome to</h2>
            {/* <h1 className="app-name">AGENT</h1> */}
            <h1 className="app-name"> DIGITAL ONBOARDING</h1>
            <h1 className="app-name">
              {companyDetails?.companyName || ""}
            </h1>{" "}
            <img
              src={require("../../../assets/images/onboardimg.png")}
              alt="Welcome Image"
              className="welcome-image"
            />
          </div>
        </div>
        <Toaster position="top-center" />
      </div>
    );
  }
};

// Connect component to Redux state
const mapStateToProps = (state) => {
  return {
    userDetail: state.USER_DETAIL,
  };
};

export default connect(mapStateToProps)(VerificationPage);
