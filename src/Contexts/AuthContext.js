import React, { createContext, useContext, useState, useEffect } from "react";

// Create a context for authentication
export const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider(props) {
  const [authUser, setAuthUser] = useState(() => {
    // Load from localStorage on page refresh
    const storedUser = localStorage.getItem("authUser");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [companyDetails, setCompanyDetails] = useState(null); // New state for company details
  const [csCoreSysID, setCsCoreSysID] = useState(null); // New state for CS Core Sys ID

  useEffect(() => {
    // Generate a new CS Core Sys ID on mount
    const newCSCoreSysID = generateCSCoreSysID();
    setCsCoreSysID(newCSCoreSysID);
  }, []);

  const generateCSCoreSysID = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let id = "";
    for (let i = 0; i < 6; i++) {
      id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    const currentDate = new Date();
    const datePart = `${currentDate.getFullYear()}${String(
      currentDate.getMonth() + 1
    ).padStart(2, "0")}${String(currentDate.getDate()).padStart(2, "0")}`;
    return `${datePart}-${id}`;
  };
  const saveUserSession = (userData) => {
    setAuthUser(userData);
  };
  const value = {
    authUser,
    isLoggedIn,
    companyDetails,
    csCoreSysID,
    setAuthUser,
    setIsLoggedIn,
    saveUserSession,
    setCsCoreSysID,
    setCompanyDetails,
  };

  return (
    <AuthContext.Provider value={value}>{props.children}</AuthContext.Provider>
  );
}
