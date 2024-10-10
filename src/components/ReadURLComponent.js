import React from 'react';
import { useLocation } from 'react-router-dom';

const ReadURLComponent = () => {
  const location = useLocation();

  // Get the full URL (pathname + query string)
  const currentPath = location.pathname; // e.g., "/verificationpage"
  const searchParams = new URLSearchParams(location.search); // e.g., "?ID=5c7307e8-ac05-4ee9-9d00-08b0176414f1"
  const id = searchParams.get('ID'); // e.g., "5c7307e8-ac05-4ee9-9d00-08b0176414f1"

  return (
    <div>
      <h2>URL Information</h2>
      <p>Current Path: {currentPath}</p>
      <p>Query Parameter (ID): {id}</p>
    </div>
  );
};

export default ReadURLComponent;
