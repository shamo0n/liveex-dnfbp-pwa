import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import * as serviceWorkerRegistration from "./serviceWorkerRegistration";
import reportWebVitals from "./reportWebVitals";
import "bootstrap/dist/css/bootstrap.min.css";
import store from "./store";
import { Provider } from "react-redux";
import { AuthProvider } from "./Contexts/AuthContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
let inactivityTimeout;

// Function to clear local storage
const clearsessionStorage = () => {
  sessionStorage.clear();
};

// Add event listener for visibility change
document.addEventListener("visibilitychange", () => {
  // Clear the timeout if user becomes active again
  if (document.visibilityState === "visible") {
    clearTimeout(inactivityTimeout);
  } else {
    // Set a timer to clear local storage after a certain period of inactivity
    // inactivityTimeout = setTimeout(clearsessionStorage, 60000); // 60000 milliseconds = 1 minute
  }
});

// Clear local storage when the browser is closed
// window.addEventListener("beforeunload", clearsessionStorage);

root.render(
  <React.StrictMode>
    <AuthProvider>
      <Provider store={store}>
        <App />
      </Provider>
    </AuthProvider>
  </React.StrictMode>
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://cra.link/PWA
serviceWorkerRegistration.register();

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
