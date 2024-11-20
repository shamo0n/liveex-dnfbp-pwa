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

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [firstRun, setFirstRun] = useState(true);

  // useEffect(() => {
  //   const loggedInUser = sessionStorage.getItem("isLoggedIn");
  //   if (loggedInUser) {
  //     setIsLoggedIn(true);
  //   } else {
  //     setFirstRun(false);
  //   }
  // }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    sessionStorage.setItem("isLoggedIn", true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem("isLoggedIn");
  };
  const basename =
    process.env.NODE_ENV === "production" ? "/DigitalOnboarding" : "";

  //basename="/DigitalOnboarding"     only use when publish live
  return (
    <Router basename={basename}>
      <div className="App">
        <Routes>
          {isLoggedIn ? (
            <>
              <AppNavbar onLogout={handleLogout} />
              <Route path="/users" element={<Users />} />
              <Route path="/" element={<ReadURLComponent />} />
            </>
          ) : (
            <>
              <Route path="/verificationpage" element={<VerificationPage />} />
              <Route path="/otp" element={<Otp />} />
              <Route
                path="/personalinformation"
                element={<PersonalInformation />}
              />
              <Route path="/error" element={<ErrorPage />} />
              <Route
                path="/:ID"
                element={<Navigate to="/verificationpage" />}
              />
              {/* ///this is only for local publish */}
              {/* <Route
                path="/*"
                element={<Navigate to="/verificationpage" replace />}
              /> */}
            </>
          )}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
