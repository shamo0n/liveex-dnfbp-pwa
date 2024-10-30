import React from "react";
import { Spinner } from "react-bootstrap";

const LoadingSpinner = () => {
  return (
    <div style={styles.overlay}>
      <Spinner animation="border" role="status" style={styles.spinner} />
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(128, 128, 128, 0.5)", // Grey background with 50% opacity
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999, // Ensure it covers other elements
  },
  spinner: {
    color: "#701E7D",
  },
};

export default LoadingSpinner;
