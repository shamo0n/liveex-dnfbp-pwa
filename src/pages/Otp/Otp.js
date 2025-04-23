import React, { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import "./Otp.css"; // Import the CSS for styling
import toast, { Toaster } from "react-hot-toast";
import LoadingSpinner from "../../components/LoadingSpinner";

const Otp = () => {
  const location = useLocation(); // Get the location object
  const navigate = useNavigate();

  // Destructure the state object to get email, phone number, and OTP
  const { email, phoneNumber, OTP, isIdAvailable } = location.state || {};
  // console.log("OTP", OTP, phoneNumber, "isIdAvailable", isIdAvailable);

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [shouldRedirect, setShouldRedirect] = useState(false);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    // Check if the ID is available on component mount
    if (!isIdAvailable) {
      setLoading(true);
      setShouldRedirect(true); // Trigger redirection if ID is not available
    }
  }, [isIdAvailable]); // Dependency on isIdAvailable to handle value changes

  if (shouldRedirect) {
    return <Navigate to="/error" />; // Redirect to error page if ID is not available
  }

  const handleChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value.replace(/[^0-9]/g, ""); // Allow only numbers
    setOtp(newOtp);

    // Move to the next input field if the value is not empty and it's not the last field
    if (value && index < otp.length - 1) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleKeyDown = (event, index) => {
    // If the user presses 'Backspace' and the current input is empty, move to the previous input
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus();
    }
  };

  const handleSubmit = (e) => {
    setLoading(true);
    e.preventDefault();
    const enteredOtp = otp.join(""); // Combine OTP inputs into a single string

    // Log the values for verification
    // console.log(`Email: ${email}`);
    // console.log(`Phone Number: ${phoneNumber}`);
    // console.log(`Entered OTP: ${enteredOtp}`);

    // Verify the OTP
    if (enteredOtp === OTP) {
      // Show success message
      setLoading(false);
      toast.success("OTP successfully verified!");

      // Delay navigation to give time for the success message to show
      setTimeout(() => {
        navigate("/PersonalInformation", {
          state: {
            CSEmail: email,
            phoneNumber: phoneNumber,
            OTP: OTP, // Pass the generated OTP
            isIdAvailable: isIdAvailable,
          },
        });
      }, 3000); // 3 second delay
    } else {
      setLoading(false);
      toast.error("Invalid OTP. Please try again.");
    }
  };

  return (
    <div className="background-container">
      {" "}
      {/* Background Container */}
      {loading && <LoadingSpinner />}
      <div className="otp-container">
        {" "}
        {/* OTP Form Container */}
        <h2>Email Verification</h2>
        <form onSubmit={handleSubmit} className="otp-form">
          <div className="otp-inputs">
            {otp.map((value, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="number"
                value={value}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                maxLength="1"
                className="otp-input"
              />
            ))}
          </div>
          <button type="submit" className="verify-button">
            Verify OTP
          </button>
        </form>
        <Toaster position="top-center" /> {/* Toast position */}
      </div>
    </div>
  );
};

export default Otp;
