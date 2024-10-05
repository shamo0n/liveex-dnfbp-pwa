// import React, { useEffect, useState } from "react";
// import { Html5QrcodeScanner, Html5QrcodeSupportedFormats } from "html5-qrcode";

// function QRScreen() {
//   const [scanResult, setScanResult] = useState(null);

//   useEffect(() => {
//     const scanner = new Html5QrcodeScanner("reader", {
//       formatsToSupport: [Html5QrcodeSupportedFormats.PDF_417],
//       qrbox: { width: 800, height: 400 }, // Adjusted qrbox for PDF417
//       fps: 10, // Increased fps for better scanning
//     });

//     const success = (result) => {
//       console.log("Scan success:", result);
//       setScanResult(result);
//       setTimeout(() => scanner.clear(), 500); // Delay clearing the scanner
//     };

//     const error = (err) => {
//       // console.warn("Scan error:", err);
//     };

//     scanner.render(success, error);

//     return () => {
//       scanner.clear();
//     };
//   }, []);

//   return (
//     <div className="container">
//       <h1>QR Code Scanning in React</h1>
//       <div id="reader" style={{ display: scanResult ? "none" : "block" }}></div>
//       {scanResult && (
//         <div>
//           <p>Success: {scanResult}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default QRScreen;

// src/components/BarcodeScanner.js
import React, { useRef, useState, useEffect, useCallback } from 'react';
import Webcam from 'react-webcam';
import { BrowserMultiFormatReader, NotFoundException } from '@zxing/library';

const QRScreen = () => {
  const webcamRef = useRef(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleScan = useCallback(async () => {
    const codeReader = new BrowserMultiFormatReader();
    if (webcamRef.current) {
      const screenshot = webcamRef.current.getScreenshot();
      if (screenshot) {
        try {
          const result = await codeReader.decodeFromImage(undefined, screenshot);
          setResult(result.text);
          setScanning(false);
        } catch (err) {
          if (err instanceof NotFoundException) {
            setError('No barcode detected, please try again.');
          } else {
            setError(`Error decoding barcode: ${err.message}`);
          }
        }
      }
    }
  }, [webcamRef]);

  useEffect(() => {
    let interval;
    if (scanning) {
      interval = setInterval(handleScan, 1000); // Try to scan every 1 second
    } else {
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [scanning, handleScan]);

  return (
    <div>
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        width="100%"
        videoConstraints={{ facingMode: "environment" }}
      />
      <button onClick={() => setScanning(!scanning)}>
        {scanning ? 'Stop Scanning' : 'Start Scanning'}
      </button>
      {result && <p>Scanned Code: {result}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default QRScreen;

// file = Html5QrcodePlugin.jsx
// import React, { useEffect, useState } from "react";

// const QRScreen = () => {
//   const [isDeviceReady, setIsDeviceReady] = useState(false);

//   useEffect(() => {
//     const onDeviceReady = () => {
//       console.log("Device is ready");
//       setIsDeviceReady(true);
//     };

//     document.addEventListener("deviceready", onDeviceReady, false);

//     return () => {
//       document.removeEventListener("deviceready", onDeviceReady, false);
//     };
//   }, []);

//   const scanBarcode = () => {
//     if (
//       isDeviceReady &&
//       window.cordova &&
//       window.cordova.plugins &&
//       window.cordova.plugins.barcodeScanner
//     ) {
//       window.cordova.plugins.barcodeScanner.scan(
//         (result) => {
//           alert(
//             "We got a barcode\n" +
//               "Result: " +
//               result.text +
//               "\n" +
//               "Format: " +
//               result.format +
//               "\n" +
//               "Cancelled: " +
//               result.cancelled
//           );
//         },
//         (error) => {
//           alert("Scanning failed: " + error);
//         },
//         {
//           preferFrontCamera: true,
//           showFlipCameraButton: true,
//           showTorchButton: true,
//           torchOn: true,
//           saveHistory: true,
//           prompt: "Place a barcode inside the scan area",
//           resultDisplayDuration: 500,
//           formats: "QR_CODE,PDF_417",
//           orientation: "landscape",
//           disableAnimations: true,
//           disableSuccessBeep: false,
//         }
//       );
//     } else {
//       console.error("Cordova or barcode scanner plugin is not available.");
//     }
//   };

//   return (
//     <div>
//       <h1>Barcode Scanner</h1>
//       <button onClick={scanBarcode}>Scan Barcode</button>
//     </div>
//   );
// };

// export default QRScreen;
