// Signup.js

import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { SignupApi, UpdatePassApi } from "../../stores/apicalls";
import { emailValidator } from "../../utils/util";
import store from "../../store";

import toast, { Toaster } from "react-hot-toast";
import { connect } from "react-redux";

import "./UpdatePassword.css";

function UpdatePassword(userDetail) {
  const navigate = useNavigate();
  const location = useLocation();

  const [userInput, setUserInput] = useState({
    password: "",
    confirmPassword: "",
  });

  const updatePassFunc = async () => {
    if (!userInput.password || !userInput.confirmPassword) {
      toast.error("Please enter your password.");
    } else if (userInput.password !== userInput.confirmPassword) {
      toast.error("Passwords do not match.");
    } else {
      try {
        const res = UpdatePassApi({
          ...userInput,
          ROW_ID_GID: location.state.ROW_ID_GID,
          Email: location.state.userInputEmail,
          Password: userInput.password,
        });
        updatePassResponseHandler(res);
      } catch (error) {
        console.error("Error handling response:", error);
        toast.error("An error occurred while updating password.");
        navigate("/login", {
          state: {
            userInputEmail: location.state.userInputEmail,
          },
        });
      }
    }
  };

  const updatePassResponseHandler = async (res) => {
    console.log("updatePassword", res);
    if (!res) {
      toast.error("Invalid response.");
      navigate("/login", {
        state: {
          userInputEmail: userInput.email,
        },
      });
      return;
    }

    try {
      const data = res.responseBody.children;
      if (data) {
        const USER_DETAIL = {};
        data.forEach((element) => {
          USER_DETAIL[element.name] = element.value;
        });

        if (USER_DETAIL.MessageCode === "0") {
          console.log("USER_DETAIL", USER_DETAIL);
          // store.dispatch({ type: "USER_DETAIL", USER_DETAIL });
          // store.dispatch({ type: "userInput", userInput });
          toast.success(USER_DETAIL.Message);
          navigate("/login", {
            state: {
              userInputEmail: userInput.email,
            },
          });
        } else {
          toast.error(USER_DETAIL.Message);
          navigate("/login", {
            state: {
              userInputEmail: userInput.email,
            },
          });
        }
      }
    } catch (error) {
      console.error("Error handling response:", error);
      toast.error("An error occurred while handling response.");
      // navigate("/login");
    }
  };
  return (
    <div className="signup-container">
      <div className="signup-content">
        <h2 className="signup-heading">Reset Password</h2>
        <p className="signup-subheading">
          Set your new password to complete the reset.
        </p>
        <input
          className="signup-input"
          type="password"
          placeholder="New Password"
          value={userInput.password}
          onChange={(e) =>
            setUserInput({ ...userInput, password: e.target.value })
          }
        />
        <input
          className="signup-input"
          type="password"
          placeholder="Confirm Password"
          value={userInput.confirmPassword}
          onChange={(e) =>
            setUserInput({ ...userInput, confirmPassword: e.target.value })
          }
        />

        <button className="appointment-button" onClick={updatePassFunc}>
          Submit
        </button>
      </div>
      <Toaster position="top-center" /> {/* Toast position */}
    </div>
  );
}
const mapStateToProps = (state) => {
  return {
    userDetail: state.USER_DETAIL,
  };
};

export default connect(mapStateToProps)(UpdatePassword);
