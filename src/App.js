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
import ReadURLComponent from "./components/ReadURLComponent";
import ErrorPage from "./pages/ErrorPage/ErrorPage";
import KycProcess from "./pages/KycProcess/KycProcess";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loggedInUser = sessionStorage.getItem("isLoggedIn");
    setIsLoggedIn(!!loggedInUser);
    setLoading(false);
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    sessionStorage.setItem("isLoggedIn", "true");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem("isLoggedIn");
  };

  const basename =
    process.env.NODE_ENV === "production" ? "/LEXAMLDigitalOnboarding" : "";

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Router basename={basename}>
      <div className="App">
        {isLoggedIn && <AppNavbar onLogout={handleLogout} />}
        <Routes>
          {/* Authenticated Routes */}
          {isLoggedIn ? (
            <>
              <Route path="/users" element={<Users />} />
              <Route path="/" element={<ReadURLComponent />} />
              <Route path="*" element={<Navigate to="/users" replace />} />
            </>
          ) : (
            /* Unauthenticated Routes */
            <>
              <Route path="/kycprocess" element={<KycProcess />} />
              <Route path="/verificationpage" element={<VerificationPage />} />
              <Route path="/otp" element={<Otp />} />
              <Route
                path="/personalinformation"
                element={<PersonalInformation />}
              />
              <Route path="/error" element={<ErrorPage />} />
              <Route
                path="*"
                element={<Navigate to="/verificationpage" replace />}
              />
            </>
          )}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
