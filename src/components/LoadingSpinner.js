import React from "react";
import { Spinner } from "react-bootstrap";

const LoadingSpinner = () => {
  return (
    <div style={styles.overlay}>
      <div style={styles.box}>
        <Spinner animation="border" role="status" style={styles.spinner} />
      </div>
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
  box: {
    backgroundColor: "#ffffff", // White background for the box
    padding: "20px", // Adds space around the spinner
    borderRadius: "10px", // Optional: rounded corners for the box
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  spinner: {
    color: "##007ad6",
  },
};

export default LoadingSpinner;
