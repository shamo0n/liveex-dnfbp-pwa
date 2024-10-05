// Login.js

import React, { useState } from "react";
import { connect } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import store from "../../store";
import { LoginApi, SEND_OTPAPI } from "../../stores/apicalls";
import toast, { Toaster } from "react-hot-toast";
import "react-toastify/dist/ReactToastify.css";
import { emailValidator, simplePasswordValidator } from "../../utils/util";
import "./ForgotPassword.css";

function ForgotPassword() {
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);
  const [userInput, setUserInput] = useState({
    email: "",
    password: "",
    securityCode: "",
  });
  const sendOtpHandler = async (res) => {
    try {
      console.log("Function called");

      if (!res || !res.responseBody || !res.responseBody.children) {
        setLoader(false);
        toast.error("Invalid response");
        return;
      }

      const ErrorMsg = res.responseBody.children[0];
      const ErMsg = res.responseBody.children[2];

      console.log("MSGGG");
      console.log("ERMSG", ErrorMsg);
      console.log("ERMSG@2", ErrorMsg.value);

      if (ErrorMsg.value === "true") {
        // Compare with string "true"
        setLoader(false);
        toast.error(ErMsg.value, {
          id: "error-toast",
          position: "top-right",
        });
        console.log("Navigating to /login");
        navigate("/login");
      } else if (ErrorMsg.value === "false") {
        // Compare with string "false"
        setLoader(false);
        let data = res.responseBody.children[2];
        toast.success(data.value, {
          id: "success-toast",
          position: "top-right",
        });

        console.log("Navigating to /otp");
        navigate("/otp", {
          state: {
            userInputEmail: userInput.email,
            statusCODE: "1",
          },
        });
        console.log("Data value:", data.value);
      } else {
        // Handle unexpected value for ErrorMsg.value
        setLoader(false);
        toast.error("Unexpected error message value");
      }
    } catch (error) {
      console.error("Error handling response:", error);
      toast.error(error.message || "An error occurred", {
        id: "error-toast",
        position: "top-right",
      });
    }
  };

  // const sendOtpHandler = async (res) => {
  //   try {
  //     console.log("ERROR");

  //     if (!res || !res.responseBody || !res.responseBody.children) {
  //       setLoader(false);
  //       toast.error("Invalid response");
  //       return;
  //     }

  //     const ErrorMsg = res.responseBody.children[0];
  //     const ErMsg = res.responseBody.children[2];

  //     console.log("MSGGG");
  //     console.log("ERMSG", ErrorMsg);
  //     console.log("ERMSG@2", ErrorMsg.value);

  //     if (ErrorMsg.value === true) {
  //       setLoader(false);
  //       toast.error(ErMsg.value, {
  //         id: "error-toast",
  //         position: "top-right",
  //       });
  //       navigate("/login");
  //     } else {
  //       setLoader(false);
  //       let data = res.responseBody.children[2];
  //       toast.success(data.value, {
  //         id: "success-toast",
  //         position: "top-right",
  //       });
  //       navigate("/otp", {
  //         state: {
  //           userInputEmail: userInput.email,
  //           statusCODE: "1",
  //         },
  //       });
  //       console.log("data");
  //       console.log(data.value);
  //     }
  //   } catch (error) {
  //     console.error("Error handling response:", error);
  //     toast.error(error.message || "An error occurred", {
  //       id: "error-toast",
  //       position: "top-right",
  //     });
  //   }
  // };

  const SendOtpFunc = () => {
    if (!userInput.email) {
      setLoader(false);
      toast("Please enter Email!", {
        icon: "⚠️",
        position: "top-right",
      });
    } else if (emailValidator(userInput.email).length > 0) {
      setLoader(false);
      toast("Please enter a valid email", {
        icon: "⚠️",
        position: "top-right",
      });
    } else {
      setLoader(true);
      SEND_OTPAPI(
        {
          ...userInput,
          Email: userInput.email,
        },
        sendOtpHandler
      );
    }
  };
  return (
    <div className="login-container">
      <div className="login-content">
        <h2 className="login-heading">Forgot</h2>
        <p className="login-subheading">Please enter your Otp!</p>

        <input
          className="login-input"
          type="email"
          placeholder="Email address"
          value={userInput.email}
          onChange={(e) =>
            setUserInput({ ...userInput, email: e.target.value })
          }
        />
        <button
          className="appointment-button"
          onClick={SendOtpFunc}
          disabled={loader}
        >
          {loader ? "Loading..." : "Submit"}
        </button>
        <div className="social-buttons">
          <button className="social-button">
            <i className="fab fa-facebook-f"></i>
          </button>
          <button className="social-button">
            <i className="fab fa-twitter"></i>
          </button>
          <button className="social-button">
            <i className="fab fa-google"></i>
          </button>
        </div>
      </div>
      <Toaster position="top-center" /> {/* Toast position */}
    </div>
  );
}

export default connect()(ForgotPassword);
