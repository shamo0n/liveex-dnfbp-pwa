import React, { useState, useEffect } from "react";
import {
  Route,
  BrowserRouter as Router,
  Routes,
  Navigate,
} from "react-router-dom";
import Users from "./pages/Users";
import AppNavbar from "./components/Navbar";
import PersonalInformation from "./pages/PersonalInformation/PersonalInformation";
import VerificationPage from "./pages/auth/VerificationPage/VerificationPage";
import Otp from "./pages/Otp/Otp";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [firstRun, setFirstRun] = useState(true);

  // useEffect(() => {
  //   const loggedInUser = localStorage.getItem("isLoggedIn");
  //   if (loggedInUser) {
  //     setIsLoggedIn(true);
  //   } else {
  //     setFirstRun(false);
  //   }
  // }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("isLoggedIn");
  };
  const basename =
    process.env.NODE_ENV === "production" ? "/LiveExShieldOnBoarding" : "";

  //basename="/LiveExShieldOnBoarding"     only use when publish live
  return (
    <Router>
      <div className="App">
        <Routes>
          {firstRun ? (
            <>
              <Route path="/verificationpage" element={<VerificationPage />} />

              <Route path="/otp" element={<Otp />} />

              <Route
                path="/personalinformation"
                element={<PersonalInformation />}
              />
              <Route
                path="/verificationpage"
                element={<Navigate to="/verificationpage" />}
              />
              <Route
                path="/personalinformation"
                element={<Navigate to="/personalinformation" />}
              />

              <Route path="/" element={<Navigate to="/verificationpage" />} />
            </>
          ) : (
            <>
              {isLoggedIn && <AppNavbar onLogout={handleLogout} />}
              <Route path="/users" element={<Users />} />
              <Route path="/users" element={<Navigate to="/users" />} />
              <Route path="*" element={<Navigate to="/verificationpage" />} />
            </>
          )}
        </Routes>
      </div>
    </Router>
  );
}

export default App;

// App.jsx
// import React from "react";
// import Html5QrcodePlugin from "./pages/QRScreen/QRScreen";

// const App = () => {
//   const handleSuccess = (decodedText, result) => {
//     console.log(`Decoded text: ${decodedText}`, result);
//   };

//   const handleError = (error) => {
//     console.error(`QR Code scan error: ${error}`);
//   };

//   return (
//     <div>
//       <h1>QR Code Scanner</h1>
//       <Html5QrcodePlugin
//         fps={10}
//         qrbox={250}
//         aspectRatio={1.0}
//         disableFlip={false}
//         qrCodeSuccessCallback={handleSuccess}
//         qrCodeErrorCallback={handleError}
//         formatsToSupport={["QR_CODE", "PDF_417"]} // Ensure this array is not empty
//         verbose={true}
//       />
//     </div>
//   );
// };
// export default App;
