// Login.js

import React, { useState } from "react";
import { connect } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import store from "../../store";
import { LoginApi } from "../../stores/apicalls";
import toast, { Toaster } from "react-hot-toast";
import { emailValidator, simplePasswordValidator } from "../../utils/util";
import LoadingSpinner from "../../components/LoadingSpinner";
import { useAuth } from "../../Contexts/AuthContext";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);
  const [loading, setLoading] = useState(false); // State variable for loader
  const [userInput, setUserInput] = useState({
    email: "",
    password: "",
    securityCode: "",
  });
  const { authUser, isLoggedIn, setIsLoggedIn, setAuthUser } = useAuth();
  const loginFunc = async (e) => {
    setLoading(true);
    if (!userInput.email) {
      setLoading(false);
      toast.error("Please Enter Email!");
    } else if (emailValidator(userInput.email).length > 0) {
      setLoading(false);
      toast.error("Please enter a valid email");
    } else if (!userInput.password) {
      setLoading(false);
      toast.error("Please Enter Password!");
    } else if (simplePasswordValidator(userInput.password).length > 0) {
      setLoading(false);
      toast.error("Please enter a valid password");
    } else {
      let tokenInfo = sessionStorage.getItem("@tokenInfo");
      tokenInfo = tokenInfo ? JSON.parse(tokenInfo) : null;
      console.log(JSON.stringify(userInput));
      const token = (tokenInfo && tokenInfo.token) || "";
      const os = (tokenInfo && tokenInfo.os) || "";
      LoginApi(
        {
          ...userInput,
          ...{
            Email: userInput.email,
            Password: userInput.password,
            DeviceID: "web",
            OSType: "web",
          },
        },
        loginResponseHandler
      );
    }
  };

  const loginResponseHandler = async (res, e) => {
    console.log("ERROR");
    console.log(res.responseBody.children[0].value);
    const errormsg = res.responseBody.children[2].value;

    if (!res) {
      setLoading(false);
      toast.error("Error: Invalid response");
      return;
    }

    try {
      const isErrorMessage = res.responseBody.children[0].value;
      const data = res.responseBody.children;
      console.log("DATADATT*********", data);
      let isDefaultPassword = null;

      for (let i = 0; i < data.length; i++) {
        if (data[i].name === "isDefaultPassword") {
          isDefaultPassword = data[i].value;
          break;
        }
      }
      console.log("AFTERGETING THIS<><<<", isDefaultPassword);

      if (isDefaultPassword === "true") {
        setLoader(false);
        navigate("/setpassscreen", {
          state: {
            // compDetails: compDetails,
            userInputEmail: userInput.email,
          },
        });
        return;
      }

      if (isErrorMessage === "false") {
        setLoading(false);
        let USER_DETAIL = {};

        data.forEach((element) => {
          USER_DETAIL[element.name] = element.value;
        });

        console.log("USR DET");
        console.log(USER_DETAIL);
        console.log(USER_DETAIL.StatusId);
        store.dispatch({ type: "USER_DETAIL", USER_DETAIL });
        sessionStorage.setItem("Email", USER_DETAIL.Email);
        sessionStorage.setItem("ROW_ID_GID", USER_DETAIL.ROW_ID_GID);
        sessionStorage.setItem("CUSTOMER_GID", USER_DETAIL.CUSTOMER_GID);
        sessionStorage.setItem("COMPANY_GID", USER_DETAIL.COMPANY_GID);
        sessionStorage.setItem("AGENT_GID", USER_DETAIL.AGENT_GID);
        sessionStorage.setItem("LOGIN_ID", USER_DETAIL.StatusId);
        sessionStorage.setItem("CustName", USER_DETAIL.CustName);
        sessionStorage.setItem("Phone", USER_DETAIL.Phone);

        sessionStorage.setItem(
          "@tokenInfo",
          JSON.stringify({
            token: USER_DETAIL.token,
            os: USER_DETAIL.OSType,
          })
        );
        sessionStorage.setItem("isLoggedIn", true); // Store the state in local storage
        // e.preventDefault();
        const isLoggedIn = sessionStorage.getItem("isLoggedIn") === true;

        setIsLoggedIn(isLoggedIn);
        setAuthUser({
          Row_ID_GID: USER_DETAIL.Row_ID_GID,
        });
        // sessionStorage.setItem("isLoggedin");
        switch (USER_DETAIL.StatusId) {
          case "2":
            navigate("/otp", {
              state: {
                // compDetails: compDetails,
                userInputEmail: userInput.email,
              },
            });
            break;
          case "3":
            navigate("/PersonalInformation", {
              state: {
                // compDetails: compDetails,
                userInputEmail: userInput.email,
              },
            });
            break;
          case "5":
            navigate("/home", {
              state: {
                // compDetails: compDetails,
                userInputEmail: userInput.email,
              },
            });
            break;
          case "6": // Assuming "6" is the correct StatusId for MobileVerifyScreen
            navigate("MobileVerifyScreen");
            break;
          default:
            toast.error("Something went wrong!!");
            break;
        }
      } else {
        setLoading(false);

        toast.error(errormsg);
      }
    } catch (error) {
      setLoading(false);

      console.error("Error handling response:", error);
      toast.error("Error: " + error);
    }
  };
  return (
    <div className="login-container">
      {loading && <LoadingSpinner />} {/* Use LoadingSpinner component */}
      <div className="login-content">
        <div className="company-info">
          <img
            style={{}}
            src={require("../../assets/images/clogo.png")}
            alt="Company Logo"
            className="company-logo"
          />
          <h1 className="company-name">LiveExShield Onboarding</h1>
        </div>
        <h2 className="login-heading">Login</h2>
        <p className="login-subheading">
          Please enter your login and password!
        </p>

        <input
          className="login-input"
          type="email"
          placeholder="Email address"
          value={userInput.email}
          onChange={(e) =>
            setUserInput({ ...userInput, email: e.target.value })
          }
        />
        <input
          className="login-input"
          type="password"
          placeholder="Password"
          value={userInput.password}
          onChange={(e) =>
            setUserInput({ ...userInput, password: e.target.value })
          }
        />

        <p className="forgot-password">
          <Link to="/forgotpassword" className="forgot-password-link">
            Forgot password?
          </Link>
        </p>
        <button
          className="appointment-button"
          onClick={(e) => loginFunc(e)}
          disabled={loader}
        >
          {"Login"}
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

        <div className="sign-up-link">
          <p>
            Don't have an account?{" "}
            <Link to="/signup" className="sign-up-link">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
      <Toaster position="top-center" /> {/* Toast position */}
    </div>
  );
}

export default connect()(Login);
