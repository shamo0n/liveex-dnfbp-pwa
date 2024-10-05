import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./VerificationPage.css";
import { SENT_MAILAPI } from "../../../stores/apicalls";
import toast, { Toaster } from "react-hot-toast";
import { useAuth } from "../../../Contexts/AuthContext";
import { connect } from "react-redux";

const VerificationPage = () => {
  const navigate = useNavigate();
  const [userInput, setUserInput] = useState({
    email: "",
    phoneNumber: "",
  });
  const [genOtp, setGenOtp] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { authUser, isLoggedIn, setIsLoggedIn, setAuthUser } = useAuth();

  // Email validation
  const emailValidator = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Phone number validation (10 digits)
  const phoneValidator = (phoneNumber) => {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phoneNumber);
  };

  // Handle form submission
  const handleVerify = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    // Validate email and phone number
    if (!emailValidator(userInput.email)) {
      setErrorMessage("Please enter a valid email.");
      return;
    }
    if (!phoneValidator(userInput.phoneNumber)) {
      setErrorMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    // Simulate API call to send email after validation
    setIsLoading(true);

    try {
      const response = await sendVerificationEmail(userInput.email);
      setSuccessMessage("Verification email sent successfully!");
      setIsLoading(false);
    } catch (error) {
      setErrorMessage(error.message || "Failed to send verification email.");
      setIsLoading(false);
    }
  };
  const OTP = Math.floor(1000 + Math.random() * 9000).toString(); // Generate a random 4-digit OTP

  // Send verification email API call
  const sendVerificationEmail = async (email) => {
    const CompanyCode = "1007"; // Replace with actual company code
    const UserName = "abdu"; // Replace with actual username
    const Password = "111"; // Replace with actual password
    const ClientName = "John Doe"; // Replace with actual client name
    const Title = "Account Verification";
    const Subject = "Verify Your Account";
    const Body = ""; // Adjust as needed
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
      await SENT_MAILAPI(body, SENT_MAILAPIResponseHandler); // Ensure SENT_MAILAPI returns a promise
    } catch (error) {
      console.error("Error sending verification email:", error);
      throw error; // Rethrow the error for handling in the caller function
    }
  };

  // Handle the API response
  const SENT_MAILAPIResponseHandler = (res) => {
    console.log("Received Response:");
    console.log(res); // Log the entire response for debugging

    // Check if the response is successful
    if (!res.success) {
      toast.error("API call failed.");
      return;
    }

    // Extract relevant information from the response body
    const { children } = res.responseBody;

    // Using destructuring to get values from children
    const isErrorMessage = children[1]?.value === "true"; // IsErrorMessage
    const message = children[2]?.value || "No message available"; // Message

    // Handle success and error based on IsErrorMessage
    if (isErrorMessage) {
      // If there is an error, handle it accordingly
      toast.error(`Error: ${message}`);
    } else {
      // If the response indicates success, handle it accordingly
      toast.success(`Success: ${message}`);
      localStorage.setItem("isLoggedIn", true); // Store the state in local storage
      // e.preventDefault();
      const isLoggedIn = localStorage.getItem("isLoggedIn") === true;
      setIsLoggedIn(isLoggedIn);

      // Navigate to the OTP page with the email, phoneNumber, and generated OTP
      navigate("/otp", {
        state: {
          email: userInput.email,
          phoneNumber: userInput.phoneNumber,
          OTP: OTP, // Pass the generated OTP
        },
      });
    }
  };

  return (
    <div className="verification-container">
      <div className="verification-card">
        <h2 className="verification-header">Verify Your Account</h2>
        <p className="verification-subheader">
          Please enter your email and phone number to verify.
        </p>
        <form className="verification-form" onSubmit={handleVerify}>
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

          <button type="submit" className="submit-button" disabled={isLoading}>
            {isLoading ? "Sending..." : "Submit"}
          </button>
        </form>
      </div>
      <Toaster position="top-center" /> {/* Toast position */}
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    userDetail: state.USER_DETAIL,
  };
};

export default connect(mapStateToProps)(VerificationPage);
