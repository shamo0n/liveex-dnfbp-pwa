import React, { createContext, useContext, useState, useEffect } from "react";

// Create a context for authentication
const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}
export function AuthProvider(props) {
  const [authUser, setAuthUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

//   useEffect(() => {
//     const subscibe = AuthService.subscibe((user) => {
//       if (user) {
//         setIsLoggedIn(true);
//         setAuthUser(user);
//       } else {
//         setIsLoggedIn(false);
//         setAuthUser(null);
//       }
//     });
//     return subscibe;
//   }, []);

  const value = {
    authUser,
    isLoggedIn,
    setIsLoggedIn,
    setAuthUser,
  };
  return (
    <AuthContext.Provider value={value}>{props.children}</AuthContext.Provider>
  );
}
