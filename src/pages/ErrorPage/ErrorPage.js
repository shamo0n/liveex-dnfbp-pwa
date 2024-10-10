import React from 'react';
import { Link } from 'react-router-dom';
import './ErrorPage.css'; // Import the CSS file

const ErrorPage = () => {
  return (
    <div className="container">
      <h1 className="title">Access Denied</h1>
      <p className="message">Oops! It seems that you don't have the necessary permissions to view this page.</p>
      <p className="instruction">Please ensure you have the correct ID in the URL.</p>
      <Link to="/verificationpage" className="link">Return to Verification Page</Link>
    </div>
  );
};

export default ErrorPage;
