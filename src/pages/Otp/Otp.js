import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Otp.css"; // Import the CSS for styling
import toast, { Toaster } from "react-hot-toast";

const Otp = () => {
  const location = useLocation(); // Get the location object
  const navigate = useNavigate();

  // Destructure the state object to get email, phone number, and OTP
  const { email, phoneNumber, OTP } = location.state || {};
  console.log("OTP", OTP, phoneNumber);

  const [otp, setOtp] = useState(["", "", "", ""]);

  const handleChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value.replace(/[^0-9]/g, ""); // Allow only numbers
    setOtp(newOtp);

    // Move to the next input field
    if (value && index < 3) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleKeyDown = (event, index) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus();
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    const enteredOtp = otp.join(""); // Combine OTP inputs into a single string

    // Log the values for verification
    console.log(`Email: ${email}`);
    console.log(`Phone Number: ${phoneNumber}`);
    console.log(`Entered OTP: ${enteredOtp}`);

    // Verify the OTP
    if (enteredOtp === OTP) {
      // Show success message
      toast.success("OTP successfully verified!");

      // Delay navigation to give time for the success message to show
      setTimeout(() => {
        navigate("/PersonalInformation", {
          state: {
            CSEmail: email,
            phoneNumber: phoneNumber,
            OTP: OTP, // Pass the generated OTP
          },
        });
      }, 3000); // 1.5 second delay
    } else {
      toast.error("Invalid OTP. Please try again.");
    }
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   const enteredOtp = otp.join(""); // Combine OTP inputs into a single string

  //   // Here you would verify the OTP
  //   // For now, we can just log the values
  //   console.log(`Email: ${email}`);
  //   console.log(`Phone Number: ${phoneNumber}`);
  //   console.log(`Entered OTP: ${enteredOtp}`);

  //   // Optionally, navigate to the next page if verification is successful
  //   if (enteredOtp === OTP) {
  //     navigate("/PersonalInformation", {
  //       state: {
  //         CSEmail: email,
  //         phoneNumber: phoneNumber,
  //         OTP: OTP, // Pass the generated OTP
  //       },
  //     });
  //   } else {
  //     toast.error("Invalid OTP. Please try again.");
  //   }
  // };

  return (
    <div className="otp-container">
      <h2>Email Verification</h2>
      <form onSubmit={handleSubmit} className="otp-form">
        <div className="otp-inputs">
          {otp.map((value, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              value={value}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              maxLength="1"
              className="otp-input"
            />
          ))}
        </div>
        <button type="submit" className="submit-button">
          Verify OTP
        </button>
      </form>
      <Toaster position="top-center" /> {/* Toast position */}
    </div>
  );
};

export default Otp;
