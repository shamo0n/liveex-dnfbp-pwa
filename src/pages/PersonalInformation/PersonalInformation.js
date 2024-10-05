import React, { useEffect, useRef, useState } from "react";
import "./PersonalInformation.css";
import {
  Input,
  StyledFaIdCard,
  UploadContainer,
  UploadLabel,
  ValidationMessage,
} from "./PersonalInformationStyle";
import { FaCheckCircle, FaFilePdf, FaTimesCircle } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import { Route, Redirect, useNavigate, useLocation } from "react-router-dom";
import {
  SAVE_CUSTOMER_INDIVIDUALAPI,
  SAVE_CUSTOMER_LEGALAPI,
  SAVE_DOCUMENTAPI,
} from "../../stores/apicalls";
import { connect } from "react-redux";
import { dateFormat } from "../../utils/util";
import axios from "axios";
import LoadingSpinner from "../../components/LoadingSpinner";

const PersonalInformation = (userDetail) => {
  const location = useLocation(); // Get the location object

  const [step, setStep] = useState(1);
  const { CSEmail, phoneNumber, OTP } = location.state || {};
  console.log("OTP", OTP, phoneNumber, CSEmail);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [selectedIDFrontImageBase64, setSelectedIDFrontImageBase64] =
    useState("");
  const [selectedIDBackImageBase64, setSelectedIDBackImageBase64] =
    useState("");
  const [selectedIDFrontImage, setSelectedIDFrontImage] = useState(null);

  const [csCoreSysID, setCsCoreSysID] = useState("");
  const [selectedIDFrontCroppedImage, setSelectedIDFrontCroppedImage] =
    useState(null);
  const [selectedIDFrontImageURL, setSelectedIDFrontImageURL] = useState("");
  const [selectedIDFrontCroppedURL, setSelectedIDFrontCroppedURL] =
    useState("");
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [confidence, setConfidence] = useState([]);
  const [faceApiResp, setFaceApiResp] = useState([]);
  const [selectedIDBackImage, setSelectedIDBackImage] = useState(null);
  const [showMobileMessage, setShowMobileMessage] = useState(false);
  const [selectedIDBackImageURL, setSelectedIDBackImageURL] = useState("");
  const [selectedSelfieImage, setSelectedSelfieImage] = useState(null);
  const [selectedSelfieImageURL, setSelectedSelfieImageURL] = useState("");
  const [currentImageType, setCurrentImageType] = useState("");
  const [matchedConfidence, setMatchedConfidence] = useState(0); // Initialize with 0
  const [isClickPending, setIsClickPending] = useState(false);
  const [openCrop, setOpenCrop] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isCustomerInfoCollapsed, setCustomerInfoCollapsed] = useState(false);

  const [isShareholderDetCollapsed, setShareholderDetCollapsed] =
    useState(true);
  const [isDirectorDetCollapsed, setDirectorDetCollapsed] = useState(true);
  const [isBankDetCollapsed, setBankDetCollapsed] = useState(true);
  const [isUBODetCollapsed, setUBODetCollapsed] = useState(true);
  const [isContactInfoCollapsed, setContactInfoCollapsed] = useState(false);

  const [file, setFile] = useState(null);
  const [response, setResponse] = useState(null);
  const [formData, setFormData] = useState({
    companyName: "",
    companyLogo: "",
    customerType: "natural",
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    idType: "",
    idNumber: "",
    isDualNationality: false,
    files: null,
    idFront: null,
    idBack: null,
    selfie: null,
  });
  useEffect(() => {
    const newCSCoreSysID = generateCSCoreSysID();
    setCsCoreSysID(newCSCoreSysID); // Set the generated ID in state
    console.log("Generated CS_CORE_SYS_ID:", newCSCoreSysID);
  }, []);
  const generateCSCoreSysID = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let id = "";

    for (let i = 0; i < 6; i++) {
      id += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    // Get the current date in YYYYMMDD format
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const day = String(currentDate.getDate()).padStart(2, "0");

    const datePart = `${year}${month}${day}`;

    // Combine the date with the random string
    return `${datePart}-${id}`;
  };
  ////////////////////*IDENTIFICATION IMAGES FUNC*\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
  const endpoint =
    "https://azureaiapi.cognitiveservices.azure.com/documentintelligence/documentModels/prebuilt-idDocument:analyze?api-version=2024-07-31-preview";
  const apiVersion = "2024-07-31-preview";
  const subscriptionKey = "03bed06868f944b6a556c6a249a87706";
  const handleUploadFileChange = (event) => {
    // uploadFrontPicture(); // Assuming you need to call this function for front image
    setLoading(true); // Start loading state
    const file = event.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = async () => {
        const dataUrl = reader.result;
        const { base64Data } = extractImageMIMETypeAndBase64(dataUrl); // Extract base64 data
        // Set values for front image
        setSelectedIDFrontImageBase64(dataUrl); // Store base64 data
        setSelectedIDFrontImage(dataUrl); // Store DataURL for preview
        setSelectedIDFrontImageURL(file); // Store file reference
        setCurrentImageType("front"); // Set the image type (front)
        handleFileChange(event, "front"); // Trigger file change handler

        // Check for face landmarks using the Luxand API
        // const landmarkResult = await checkForLandmarks(file);
        await handleUpload(base64Data);
      };

      reader.readAsDataURL(file); // Read file as DataURL
    } else {
      setLoading(false);
      console.error("No file selected");
      toast.error("Please select a file.");
    }
  };

  // Function to handle the file upload and API request (Azure OCR API)
  const handleUpload = async (base64String) => {
    setSelectedIDFrontImageBase64(base64String);
    if (!base64String) {
      alert("Please select a file");
      return;
    }

    try {
      // Making the API request to analyze the ID document using the base64 string
      const result = await axios({
        method: "POST",
        url: `${endpoint}`, // Azure OCR endpoint with version
        headers: {
          "Ocp-Apim-Subscription-Key": subscriptionKey,
          "Content-Type": "application/json", // JSON payload for base64
        },
        data: JSON.stringify({
          base64Source: base64String, // Sending the base64 string as 'base64Source'
        }),
      });

      // Check if the status is 202 (Accepted)
      if (result.status === 202) {
        const operationLocation = result.headers["operation-location"];
        console.log("Operation location:", operationLocation);

        // Start polling for the result
        await pollForResult(operationLocation);
      } else {
        console.error("Unexpected status code:", result.status);
      }
    } catch (error) {
      // Handle specific errors
      if (error.response) {
        console.error("API response error:", error.response.data);
      } else if (error.request) {
        console.error("No response received:", error.request);
      } else {
        console.error("Error during request setup:", error.message);
      }
    }
  };

  // Polling function to get the final result from the operation-location
  const pollForResult = async (operationLocation) => {
    const pollInterval = 3000; // Poll every 3 seconds

    const poll = async () => {
      try {
        const pollResult = await axios({
          method: "GET",
          url: operationLocation, // Polling endpoint (operation-location from previous response)
          headers: {
            "Ocp-Apim-Subscription-Key": subscriptionKey,
          },
        });

        console.log("Poll result status:", pollResult.data.status);

        // Check if the result is complete
        if (pollResult.data.status === "succeeded") {
          setLoading(false);
          console.log("Final result:", pollResult.data);
          console.log(
            "Final result:",
            pollResult.data.analyzeResult.documents[0].fields
          );
          console.log(
            "Final result:",
            pollResult.data.analyzeResult.documents[0].fields.DateOfBirth
              .content
          );
          console.log(
            "Final result:",
            pollResult.data.analyzeResult.documents[0].fields.DateOfIssue
              .content
          );
          console.log(
            "Final result:",
            pollResult.data.analyzeResult.documents[0].fields.DateOfExpiration
              .content
          );
          setResponse(pollResult.data.analyzeResult.documents[0].fields); // Store final result
        } else if (pollResult.data.status === "failed") {
          setLoading(false);

          console.error("OCR processing failed.");
        } else {
          // Still processing, keep polling
          setTimeout(poll, pollInterval);
        }
      } catch (error) {
        console.error("Error during polling:", error);
      }
    };

    // Start polling immediately
    poll();
  };

  // Function to handle ID Back file input change and convert to base64

  const handleIDBACKuploadFileChange = (event) => {
    // uploadFrontPicture(); // Assuming you need to call this function for front image
    setLoading(true); // Start loading state
    const file = event.target.files[0];

    if (file) {
      setLoading(false);
      const reader = new FileReader();

      reader.onloadend = async () => {
        const dataUrl = reader.result;
        const { base64Data } = extractImageMIMETypeAndBase64(dataUrl); // Extract base64 data

        // Set values for front image
        setSelectedIDBackImageBase64(dataUrl); // Store base64 data
        setSelectedIDBackImage(dataUrl); // Store DataURL for preview
        setSelectedIDBackImageURL(file); // Store file reference
        setCurrentImageType("back"); // Set the image type (front)
        handleFileChange(event, "back"); // Trigger file change handler

        await handleUploadBack(base64Data);
      };

      reader.readAsDataURL(file); // Read file as DataURL
    } else {
      setLoading(false);
      console.error("No file selected");
      toast.error("Please select a file.");
    }
  };
  const handleUploadBack = (base64String) => {
    setSelectedIDBackImageBase64(base64String);

    if (!base64String) {
      alert("Please select a file");
      return;
    }

    // For back ID image, no OCR call is needed
    console.log("Back ID image uploaded successfully.");
    // You can further process or upload the base64 string here if needed
  };

  ///////////*******END******//////////

  const extractImageMIMETypeAndBase64 = (dataUrl) => {
    const regex = /^(data:image\/\w+);base64,(.+)/;
    const match = dataUrl.match(regex);
    if (match && match.length === 3) {
      const mimeType = match[1];
      const base64Data = match[2];
      return { mimeType, base64Data };
    } else {
      console.error("Invalid data URL");
      return { mimeType: null, base64Data: "" };
    }
  };

  const handleFileChange = (event, imageType) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result;
        if (imageType === "front") {
          console.log("CALLEDIDFRONT><", dataUrl);
          setSelectedIDFrontCroppedImage(dataUrl);
          setSelectedIDFrontImage(dataUrl);
        } else if (imageType === "back") {
          setSelectedIDBackImage(dataUrl);
        } else if (imageType === "selfie") {
          console.log("CALLEDIDSElfie><", dataUrl);
          setSelectedSelfieImage(dataUrl);
        }
        setCurrentImageType(imageType);
        setOpenCrop(true);
      };
      reader.readAsDataURL(file);
    } else {
      console.error("No file selected");
      toast.error("Please select a file.");
    }
  };

  ////////////////////*UPLOAD IMAGES FUNC*\\\\\\\\\\\\\\\\\\\\\\\\\\\\\

  const uploadFrontPicture = () => {
    if (!selectedIDFrontImageBase64) {
      console.error("No base64 data for the front image");
      toast.error("Please select and upload a valid ID front image.");
      return;
    }

    // setLoader(true);
    console.log("FrontBase64", selectedIDFrontImageBase64);
    // Function to convert Base64 string to a byte array
    const base64ToByteArray = (base64String) => {
      const binaryString = atob(base64String); // Decode the Base64 string to binary data
      const len = binaryString.length;
      const bytes = new Uint8Array(len); // Create a Uint8Array to hold the byte data

      // Convert binary string to byte array
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      return bytes;
    };

    // Assuming `selectedIDFrontImageBase64` holds the Base64 string
    console.log("selectedIDFrontImageBase64", selectedIDFrontImageBase64);

    const byteArray = base64ToByteArray(selectedIDFrontImageBase64);
    console.log("byteArray", byteArray);

    const data = {
      CompanyCode: "1007",
      UserName: "abdu",
      Password: "111",
      Doccument_Master_type: "1",
      CORE_SYSTEM_ID: csCoreSysID,
      Document_NO: "",
      Document_issue_Date: dateFormat(formData.issueDate),
      Document_expiry_Date: dateFormat(formData.expiryDate),
      doc_MASTER_DETAILS: "",
      remarks: "",
      doc_name: formData.idType === "4" ? "EID.png" : "Passport.png",
      doc_Byte: "",
      doc_Base64: selectedIDFrontImageBase64,
    };

    // if (!data.ROW_ID_GID || !data.Email) {
    //   console.error("User details are incomplete");
    //   toast.error("User details are incomplete. Please try again.");
    //   // setLoader(false);
    //   return;
    // }

    SAVE_DOCUMENTAPI(data, IMGBASE64ResponseHandler);
  };

  const uploadBackPicture = (base64String) => {
    if (!selectedIDFrontImageBase64) {
      console.error("No base64 data for the front image");
      toast.error("Please select and upload a valid ID front image.");
      return;
    }

    // setLoader(true);
    console.log("BasicBase64", selectedIDBackImageBase64);

    const data = {
      CompanyCode: "1007",
      UserName: "abdu",
      Password: "111",
      Doccument_Master_type: "1",
      CORE_SYSTEM_ID: csCoreSysID,
      Document_NO: "",
      Document_issue_Date: dateFormat(formData.issueDate),
      Document_expiry_Date: dateFormat(formData.expiryDate),
      doc_MASTER_DETAILS: "",
      remarks: "",
      doc_name: "EIDBACK.png",
      doc_Byte: selectedIDBackImageBase64,
    };

    // if (!data.ROW_ID_GID || !data.Email) {
    //   console.error("User details are incomplete");
    //   toast.error("User details are incomplete. Please try again.");
    //   // setLoader(false);
    //   return;
    // }

    SAVE_DOCUMENTAPI(data, IMGBASE64ResponseHandler);
  };

  const SELFIEIMG64ResponseHandler = async (res) => {
    // setLoader(true);
    console.log("IMGBASE64Resp");
    console.log(res.responseBody.children[0]);
    let ErrorMsg = res.responseBody.children[0];
    let ErrorMsgV = res.responseBody.children[2];
    console.log("ErorMsg");
    console.log(ErrorMsgV.value);
    console.log(ErrorMsg.value);
    if (ErrorMsg.value !== "false") {
      // setLoader(false);
      toast.error(ErrorMsgV.value);
    } else {
      // setLoader(false);
      // props.navigation.navigate("ProofDocScreen", {
      //   compDetails: props.route.params.compDetails,
      //   firstname: props.route.params.firstname,
      //   middlename: props.route.params.middlename,
      //   lastname: props.route.params.lastname,
      //   mobilenumber: props.route.params.mobilenumber,
      //   street: props.route.params.street,
      //   state: props.route.params.state,
      //   city: props.route.params.city,
      //   zipcode: props.route.params.zipcode,
      //   country: props.route.params.country,
      //   dateOfBirth: props.route.params.dateOfBirth,
      //   confidence: props.confidence,
      //   userInputEmail: props.route.params.userInputEmail,
      // });
      let data = res.responseBody.children[2];
      console.log("dara");
      console.log(data);
      if (data !== "") {
        // setLoader(false);
        console.log(data.value);
      } else {
        toast.error(ErrorMsgV.value);
      }
    }
  };

  const IMGBASE64ResponseHandler = async (res) => {
    setLoading(true);
    console.log("IMGBASE64Resp", res);
    console.log("IMGBASE64Resp", res.responseBody);
    console.log("IMGBASE64Resp", res.responseBody.children[0]);
    console.log("IMGBASE64Resp", res.responseBody.children[2]);

    const ErrorMsg = res.responseBody.children[0];
    const ErrorMsg1 = res.responseBody.children[2];

    if (ErrorMsg.value !== "2") {
      setLoading(false);
      toast.error(ErrorMsg1.value);
    } else {
      const data = res.responseBody.children[2];
      if (data?.value) {
        setLoading(false);
        toast.success(ErrorMsg1.value);
        console.log(data.value);
      } else {
        setLoading(false);
        toast.error("Something went wrong!!");
      }
    }
  };

  ////////////////////*****************E N D***************\\\\\\\\\\\\\\\\\\\\\\\\\\\\\

  const handleNextStep = (response) => {
    console.log("formData.customerType", formData.customerType);

    if (step === 4) {
      // Check the customer type before running the API function
      if (formData.customerType === "legal") {
        SAVE_CUSTOMER_LEGALAPIFunc();
      } else if (formData.customerType === "natural") {
        SAVE_CUSTOMER_INDIVIDUALAPIFunc(response);
      }
    }
    setStep((prevStep) => prevStep + 1); // Move to the next step
  };
  const handleComplete = () => {
    // Show a success message
    toast.success("Thank you for completing the steps!");

    // Navigate to the verification page after showing the message
    setTimeout(() => {
      navigate("/VerificationPage");
    }, 3000); // Delay navigation to allow the message to be shown
  };

  const handlePreviousStep = () => {
    if (step > 1) setStep(step - 1);
  };
  const formatDate = (dateString) => {
    if (!dateString) return ""; // Handle null or undefined values
    const date = new Date(dateString);

    // Check if the date is valid
    if (isNaN(date.getTime())) {
      console.error("Invalid date format:", dateString);
      return ""; // Return empty string if the date is invalid
    }

    return date.toISOString().split("T")[0]; // Ensure correct yyyy-MM-dd format
  };
  const convertToDateInputFormat = (dateString) => {
    const [day, month, year] = dateString.split("/"); // Split the date by "/"
    return `${year}-${month}-${day}`; // Return in yyyy-MM-dd format
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({ ...formData, [name]: files ? files[0] : value });
  };
  const handleCheckboxInputChange = (e) => {
    const { name, type, value, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value, // Use checked for checkboxes
    });
  };

  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const SAVE_CUSTOMER_LEGALAPIFunc = async (email) => {
    const CompanyCode = "1007";
    const UserName = "abdu";
    const Password = "111";
    const body = {
      CompanyCode,
      UserName,
      Password,
      CS_CORE_SYS_ID: csCoreSysID,
      CS_LEGAL_NAME: formData.legalName,
      CS_DATE_OF_INC: dateFormat(formData.incorporationDate),
      CS_CNTRY_OF_INC: formData.countryIncorporation,
      CS_LICENSE_TYPE: formData.licenseType,
      CS_ID_NUMBER: response.DocumentNumber.content
        ? response.DocumentNumber.content
        : formData.idNumber,
      CS_ISSUE_DATE: dateFormat(formData.issueDate),
      CS_EXPIRY_DATE: dateFormat(formData.expiryDate),
      CS_SOF: formData.sourceOfFunds,
      CS_EMAIL: CSEmail,
      CS_PHONE: phoneNumber,
      CS_ADDRESS: formData.registeredOfficeAddress,
      CS_CITY: formData.city,
      CS_TRN_NUMBER: formData.trn,
      CS_ADDRESS_EXPIRY_DATE: dateFormat(formData.addressExpiryDate),
      CS_MANAGEMENT_COMPANY: formData.managementCompany,
      CS_BS_ACTICITY: formData.businessActivity,
      CS_OP_CNTRY: formData.countriesOfOperation,
      CS_OTHER_DETAILS: "",
      CS_CNTRY_OF_SOF: formData.sourceOfFundsCountry,
      CS_RESIDENCY_STATUS: formData.residencyStatus,
      CS_LICENSE_CATEGORY: formData.licenseCategory,
      CS_JURISDICTION: formData.jurisdiction,
    };

    try {
      await SAVE_CUSTOMER_LEGALAPI(body, SAVE_CUSTOMER_LEGALAPIResponseHandler);
    } catch (error) {
      console.error("Error @:", error);
      throw error;
    }
  };

  const SAVE_CUSTOMER_LEGALAPIResponseHandler = (res) => {
    console.log("SAVE_CUSTOMER_LEGALAPIResponseHandler", res);
    console.log("SAVE_CUSTOMER_LEGALAPIResponseHandler", res.responseBody);
    console.log(
      "SAVE_CUSTOMER_LEGALAPIResponseHandler",
      res.responseBody.children[0]
    );
    console.log(
      "SAVE_CUSTOMER_LEGALAPIResponseHandler",
      res.responseBody.children[2]
    );

    const ErrorMsg = res.responseBody.children[0];
    const ErrorMsg1 = res.responseBody.children[2];

    if (ErrorMsg.value !== "false") {
      // setLoader(false);
      toast.error(ErrorMsg1.value);
      handleUpload();
    } else {
      const data = res.responseBody.children[2];
      if (data?.value) {
        // setLoader(false);
        console.log(data.value);
      } else {
        // setLoader(false);
        toast.error("Something went wrong!!");
      }
    }
  };

  const SAVE_CUSTOMER_INDIVIDUALAPIFunc = async () => {
    console.log("@NATURALCUSTOMER OCR DATA");
    console.log(response);

    // Safely log the date of birth content from response
    console.log("formData.dateOfBirth:", response?.DateOfBirth?.content);

    // Safely access properties in the response with fallback to formData
    const CompanyCode = "1007"; // Replace with actual company code
    const UserName = "abdu"; // Replace with actual username
    const Password = "111"; // Replace with actual password

    // Construct the body of the request
    const body = {
      CompanyCode,
      UserName,
      Password,
      CS_CORE_SYS_ID: csCoreSysID,
      CS_FIRST_NAME: response?.LastName?.content || formData.firstName,
      CS_LAST_NAME: response?.FirstName?.content || formData.lastName,
      CS_DATE_OF_BIRTH: response?.DateOfBirth?.content,
      CS_CNTRY_OF_NAT: formData.nationality,
      CS_ID_TYPE: formData.idType,
      CS_ID_NUMBER: response.DocumentNumber.content
        ? response.DocumentNumber.content
        : formData.idNumber,
      CS_ISSUE_DATE: response.DateOfIssue.content,

      CS_EXPIRY_DATE: response.DateOfExpiration.content,
      CS_SOF: formData.sourceOfFunds,
      CS_EMAIL: CSEmail,
      CS_PHONE: phoneNumber,
      CS_ADDRESS: formData.address,
      CS_OCCUPATION: formData.occupation,
      CS_SOW: formData.sourceOfWealth,
      CS_PEP: formData.pep,
      CS_CITY: formData.city,
      CS_RESIDENCY_STATUS: formData.residencyStatus,
      CS_COUNTRY_OF_BIRTH: formData.countryOfBirth,
      CS_CNTRY_OF_DUAL_NATIONALITY: "",
      CS_PROFESSION: formData.profession,
    };

    try {
      // Call the API with the constructed body and handle the response
      await SAVE_CUSTOMER_INDIVIDUALAPI(
        body,
        SAVE_CUSTOMER_INDIVIDUALAPIResponseHandler
      );
    } catch (error) {
      console.error("Error @:", error);
      throw error; // Rethrow the error for further handling
    }
  };

  // Response handler for SAVE_CUSTOMER_INDIVIDUALAPI
  const SAVE_CUSTOMER_INDIVIDUALAPIResponseHandler = (res) => {
    console.log("SAVE_CUSTOMER_INDIVIDUALAPIResponseHandler:", res);

    // Safely access response body and its children using optional chaining
    const responseBody = res?.responseBody;
    const ErrorMsg = responseBody?.children?.[0];
    const ErrorMsg1 = responseBody?.children?.[2];

    // Log the error message values
    console.log(
      "SAVE_CUSTOMER_INDIVIDUALAPIResponseHandlerErrorMsg:",
      ErrorMsg
    );
    console.log(
      "SAVE_CUSTOMER_INDIVIDUALAPIResponseHandlerErrorMsg1:",
      ErrorMsg1
    );

    // Check if the response structure is valid
    if (!ErrorMsg || !ErrorMsg1) {
      console.error("Unexpected response structure:", res);
      toast.error("Unexpected API response format!");
      return;
    }

    // If the error message value is not "false", show error
    if (ErrorMsg.value !== "2") {
      toast.error(ErrorMsg1?.value || "An error occurred");
    } else {
      // Process success response
      const data = responseBody?.children?.[2];
      if (data?.value) {
        uploadFrontPicture();
        if (formData.idType === "4") {
          console.log("FUNCTIONRUNFORBACKIMG");

          uploadBackPicture();
        }

        console.log("API response data:", data.value);
      } else {
        toast.error("Something went wrong!!");
      }
    }
  };

  const toggleSection = (section) => {
    if (section === "customerdetail") {
      setCustomerInfoCollapsed(!isCustomerInfoCollapsed);
    } else if (section === "shareholderdetails") {
      setShareholderDetCollapsed(!isShareholderDetCollapsed);
    } else if (section === "directordetails") {
      setDirectorDetCollapsed(!isDirectorDetCollapsed);
    } else if (section === "bankdetails") {
      setBankDetCollapsed(!isBankDetCollapsed);
    } else if (section === "ubodetails") {
      setUBODetCollapsed(!isUBODetCollapsed);
    } else if (section === "contact") {
      setContactInfoCollapsed(!isContactInfoCollapsed);
    }
  };
  const saveCustomer = () => {
    // Check the customer type before running the API function
    if (formData.customerType === "legal") {
      SAVE_CUSTOMER_LEGALAPIFunc();
    } else if (formData.customerType === "natural") {
      SAVE_CUSTOMER_INDIVIDUALAPIFunc(response);
    } else {
      // Handle invalid customer type
      console.error("Invalid customer type selected");
    }
  };
  return (
    <div className="company-info-container">
      {loading && <LoadingSpinner />}
      <div className="company-header">
        <img
          src={formData.companyLogo || "/default-logo.png"}
          alt="Company Logo"
          className="company-logo"
        />
        <h2 className="company-name">
          {formData.companyName || "Company Name"}
        </h2>
      </div>
      <div className="steps-container">
        <div className="progress-indicator">
          <div className={`step-circle ${step >= 1 ? "active" : ""}`}>1</div>
          <div className={`step-circle ${step >= 2 ? "active" : ""}`}>2</div>
          <div className={`step-circle ${step >= 3 ? "active" : ""}`}>3</div>
          <div className={`step-circle ${step >= 4 ? "active" : ""}`}>4</div>
          <div className={`step-circle ${step >= 5 ? "active" : ""}`}>5</div>
        </div>

        {step === 1 && (
          <div className="step">
            <h3>Select Customer Type</h3>
            {/* Customer Type Selection */}
            <label htmlFor="customerType">Customer Type*:</label>
            <select
              id="customerType"
              name="customerType"
              value={formData.customerType}
              onChange={handleInputChange}
              required
            >
              <option value="">Select Customer Type</option>
              <option value="natural">Natural Person</option>
              <option value="legal">Legal Entities</option>
            </select>
          </div>
        )}
        {step === 2 && (
          <div className="step">
            <h3>Select ID Type</h3>
            <label htmlFor="idType">ID Type*:</label>
            <select
              id="idType"
              name="idType"
              value={formData.idType}
              onChange={handleInputChange}
              required
            >
              <option value="">Select ID Type</option>
              <option value="4">Emirates ID</option>
              <option value="5">Passport</option>
            </select>
          </div>
        )}
        {step === 3 && (
          <>
            {formData.idType === "4" ? (
              <div className="row justify-content-center">
                <h3>Select Emirates ID</h3>
                <div className="col-md-4">
                  <div className="card-body text-center">
                    <UploadContainer>
                      <UploadLabel
                        htmlFor="idFrontStep3"
                        // className="img-thumbnail"
                      >
                        <Input
                          type="file"
                          id="idFrontStep3"
                          name="idFrontStep3"
                          capture="environment"
                          accept="image/*"
                          onChange={handleUploadFileChange}
                          style={{ display: "none" }}
                          disabled={!!selectedIDFrontCroppedImage}
                        />
                        <div className="upload-content">
                          <StyledFaIdCard />
                          <h5 className="my-3">ID Front</h5>
                        </div>
                      </UploadLabel>
                    </UploadContainer>
                    {selectedIDFrontCroppedImage && (
                      <img
                        src={selectedIDFrontCroppedImage}
                        alt="Selected ID Front"
                        className="id-preview"
                      />
                    )}
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="card-body text-center">
                    <UploadContainer>
                      <UploadLabel
                        htmlFor="idBackStep3"
                        // className="img-thumbnail"
                      >
                        <Input
                          type="file"
                          id="idBackStep3"
                          name="idBackStep3"
                          capture="environment"
                          accept="image/*"
                          onChange={
                            selectedIDFrontCroppedImage
                              ? handleIDBACKuploadFileChange
                              : () => alert("Please upload ID Front first")
                          }
                          style={{ display: "none" }}
                          disabled={!!selectedIDBackImage}
                        />
                        <div className="upload-content">
                          <StyledFaIdCard />
                          <h5 className="my-3">ID Back</h5>
                        </div>
                      </UploadLabel>
                    </UploadContainer>
                    {selectedIDBackImage && (
                      <img
                        src={selectedIDBackImage}
                        alt="Selected ID Back"
                        className="id-preview"
                      />
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="row justify-content-center">
                <h3>Select Passport</h3>
                <div className="col-md-4">
                  <div className="card-body text-center">
                    <UploadContainer>
                      <UploadLabel
                        htmlFor="idFrontStep3"
                        // className="img-thumbnail"
                      >
                        <Input
                          type="file"
                          id="idFrontStep3"
                          name="idFrontStep3"
                          capture="environment"
                          accept="image/*"
                          onChange={handleUploadFileChange}
                          style={{ display: "none" }}
                          disabled={!!selectedIDFrontCroppedImage}
                        />
                        <div className="upload-content">
                          <StyledFaIdCard />
                          <h5 className="my-3">Front</h5>
                        </div>
                      </UploadLabel>
                    </UploadContainer>
                    {selectedIDFrontCroppedImage && (
                      <img
                        src={selectedIDFrontCroppedImage}
                        alt="Selected ID Front"
                        className="id-preview"
                      />
                    )}
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {step === 4 && (
          <div className="step">
            <h3
              className={`section-heading ${
                isCustomerInfoCollapsed ? "collapsed" : ""
              }`}
              onClick={() => toggleSection("customerdetail")}
            >
              Customer Information
              <span className="arrow">
                {isCustomerInfoCollapsed ? "▼" : "▲"}
              </span>
            </h3>
            {!isCustomerInfoCollapsed && (
              <>
                <label htmlFor="coreSysId">Core System ID*:</label>
                <input
                  type="text"
                  id="coreSysId"
                  name="csCoreSysID"
                  placeholder="Core System ID"
                  value={csCoreSysID}
                  disabled
                  required
                />

                {formData.customerType === "natural" && (
                  <>
                    <label htmlFor="firstName">First Name*:</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      placeholder="Enter First Name"
                      value={
                        response.LastName.content
                          ? response.LastName.content
                          : formData.firstName
                      }
                      onChange={handleInputChange}
                      required
                    />

                    <label htmlFor="lastName">Last Name*:</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      placeholder="Enter Last Name"
                      value={
                        response.FirstName.content
                          ? response.FirstName.content
                          : formData.lastName
                      }
                      onChange={handleInputChange}
                      required
                    />
                    <label htmlFor="dateOfBirth">Date of Birth</label>
                    <input
                      type="date"
                      id="dateOfBirth"
                      name="dateOfBirth"
                      value={
                        response.DateOfBirth.content
                          ? formatDate(response.DateOfBirth.content)
                          : formData.dateOfBirth
                      }
                      onChange={handleInputChange}
                      required
                    />
                    <label htmlFor="profession">Profession*:</label>
                    <select
                      id="profession"
                      name="profession"
                      value={formData.profession}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Profession</option>
                      <option value="teacher">Teacher</option>
                      <option value="engineer">Engineer</option>
                      <option value="doctor">Doctor</option>
                      <option value="business">Business Owner</option>
                      <option value="lawyer">Lawyer</option>
                      <option value="artist">Artist</option>
                      <option value="accountant">Accountant</option>
                      <option value="consultant">Consultant</option>
                    </select>

                    <label htmlFor="nationality">Nationality*:</label>
                    <select
                      id="nationality"
                      name="nationality"
                      value={formData.nationality}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Nationality</option>
                      <option value="US">American</option>
                      <option value="CA">Canadian</option>
                      <option value="GB">British</option>
                      <option value="IN">Indian</option>
                      <option value="PK">Pakistani</option>
                      <option value="AU">Australian</option>
                      <option value="CN">Chinese</option>
                    </select>
                    <div style={{ display: "flex", gap: "20px" }}>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "flex-start",
                        }}
                      >
                        <label htmlFor="isDualNationality">
                          Is Dual Nationality?
                        </label>
                        <input
                          type="checkbox"
                          id="isDualNationality"
                          name="isDualNationality"
                          checked={formData.isDualNationality}
                          onChange={handleCheckboxInputChange}
                        />
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "flex-start",
                        }}
                      ></div>
                    </div>
                    <label htmlFor="idType">ID Type*:</label>
                    <select
                      id="idType"
                      name="idType"
                      value={formData.idType}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select ID Type</option>
                      <option value="4">Emirates ID</option>
                      <option value="5">Passport</option>
                    </select>
                    <label htmlFor="idNumber">ID Number*</label>
                    <input
                      type="text"
                      id="idNumber"
                      name="idNumber"
                      placeholder="Enter ID Number"
                      value={
                        response.DocumentNumber.content
                          ? response.DocumentNumber.content
                          : formData.idNumber
                      }
                      onChange={handleInputChange}
                      required
                    />
                    <label htmlFor="address">Address*</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      placeholder="Enter Address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                    />
                    <label htmlFor="countryOfBirth">Country of Birth*:</label>
                    <select
                      id="countryOfBirth"
                      name="countryOfBirth"
                      value={formData.countryOfBirth}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Country of Birth</option>
                      <option value="US">United States</option>
                      <option value="GB">United Kingdom</option>
                      <option value="CA">Canada</option>
                      <option value="IN">India</option>
                      <option value="AE">United Arab Emirates</option>
                    </select>

                    <label htmlFor="occupation">Occupation*:</label>
                    <select
                      id="occupation"
                      name="occupation"
                      value={formData.occupation}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Occupation</option>
                      <option value="1329">Teacher</option>
                      <option value="1330">Engineer</option>
                      <option value="1331">Doctor</option>
                      <option value="1332">Business Owner</option>
                      <option value="1333">Lawyer</option>
                      <option value="1334">Artist</option>
                    </select>
                    <label htmlFor="sourceOfWealth">Source of Wealth*:</label>
                    <select
                      id="sourceOfWealth"
                      name="sourceOfWealth"
                      value={formData.sourceOfWealth}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Source of Wealth</option>
                      <option value="1">INHERITANCE</option>
                      <option value="2">DIVIDEND</option>
                    </select>
                    <label htmlFor="pep">
                      Politically Exposed Person (PEP)*:
                    </label>
                    <select
                      id="pep"
                      name="pep"
                      value={formData.pep}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Is the person a PEP?</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </>
                )}
                <label htmlFor="city">City</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  placeholder="Enter City"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="alias">Alias</label>
                <input
                  type="text"
                  id="alias"
                  name="alias"
                  placeholder="Enter Alias"
                  value={formData.alias}
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="customerEmail">Email*:</label>
                <input
                  type="email"
                  id="customerEmail"
                  name="customerEmail"
                  placeholder="Enter Email"
                  value={CSEmail}
                  disabled
                  required
                />
                <label htmlFor="issueDate">Issue Date</label>
                <input
                  type="date"
                  id="issueDate"
                  name="issueDate"
                  value={
                    response.DateOfIssue.content
                      ? convertToDateInputFormat(response.DateOfIssue.content)
                      : formData.issueDate
                  }
                  onChange={handleInputChange}
                  required
                />

                <label htmlFor="expiryDate">Expiry Date</label>
                <input
                  type="date"
                  id="expiryDate"
                  name="expiryDate"
                  value={
                    response.DateOfExpiration.content
                      ? convertToDateInputFormat(
                          response.DateOfExpiration.content
                        )
                      : formData.expiryDate
                  }
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="customerPhone">Phone*:</label>
                <input
                  type="tel"
                  id="customerPhone"
                  name="customerPhone"
                  placeholder="Enter Phone Number"
                  value={phoneNumber}
                  disabled
                  required
                />
                <label htmlFor="sourceOfFunds">Source of Funds*:</label>
                <select
                  id="sourceOfFunds"
                  name="sourceOfFunds"
                  value={formData.sourceOfFunds}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Source of Funds</option>
                  <option value="01">Business Income</option>
                  <option value="02">Investment Income</option>
                  <option value="03">Inheritance</option>
                  <option value="04">Salary</option>
                  <option value="05">Savings</option>
                </select>

                <label htmlFor="residencyStatus">Residency Status*:</label>
                <select
                  id="residencyStatus"
                  name="residencyStatus"
                  value={formData.residencyStatus}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Residency Status</option>
                  <option value="1">Resident</option>
                  <option value="2">Non-Resident</option>
                </select>

                {formData.customerType === "legal" && (
                  <>
                    <label htmlFor="legalName">Legal Name*:</label>
                    <input
                      type="text"
                      id="legalName"
                      name="legalName"
                      placeholder="Enter Legal Name"
                      value={formData.legalName}
                      onChange={handleInputChange}
                      required
                    />

                    <label htmlFor="businessActivity">
                      Business Activity*:
                    </label>
                    <select
                      id="businessActivity"
                      name="businessActivity"
                      value={formData.businessActivity}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Business Activity</option>
                      <option value="retail">Retail</option>
                      <option value="wholesale">Wholesale</option>
                      <option value="manufacturing">Manufacturing</option>
                      <option value="service">Service Provider</option>
                      <option value="construction">Construction</option>
                      <option value="it">Information Technology</option>
                      <option value="finance">Finance</option>
                    </select>
                    <label htmlFor="incorporationDate">
                      Date of Incorporation*:
                    </label>
                    <input
                      type="date"
                      id="incorporationDate"
                      name="incorporationDate"
                      value={formData.incorporationDate}
                      onChange={handleInputChange}
                      required
                    />
                    <label htmlFor="countryIncorporation">
                      Country of Incorporation*:
                    </label>
                    <select
                      id="countryIncorporation"
                      name="countryIncorporation"
                      value={formData.countryIncorporation}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Country</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="GB">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="IN">India</option>
                      <option value="CN">China</option>
                      <option value="DE">Germany</option>
                    </select>
                    <label htmlFor="licenseType">License Type*:</label>
                    <select
                      id="licenseType"
                      name="licenseType"
                      value={formData.licenseType}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select License Type</option>
                      <option value="1">Business License</option>
                      <option value="2">Professional License</option>
                      <option value="3">Trading License</option>
                      <option value="4">Freelance License</option>
                      <option value="5">Industrial License</option>
                      <option value="6">Commercial License</option>
                    </select>
                    <label htmlFor="licenseNumber">License Number*:</label>
                    <input
                      type="text"
                      id="licenseNumber"
                      name="licenseNumber"
                      placeholder="Enter License Number"
                      value={formData.licenseNumber}
                      onChange={handleInputChange}
                      required
                    />

                    <label htmlFor="registeredOfficeAddress">
                      Registered Office Address
                    </label>
                    <input
                      type="text"
                      id="registeredOfficeAddress"
                      name="registeredOfficeAddress"
                      placeholder="Enter Registered Office Address"
                      value={formData.registeredOfficeAddress}
                      onChange={handleInputChange}
                      required
                    />

                    <label htmlFor="sourceOfFundsCountry">
                      Source of Funds Country*:
                    </label>
                    <select
                      id="sourceOfFundsCountry"
                      name="sourceOfFundsCountry"
                      value={formData.sourceOfFundsCountry}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">
                        Select Country of Source of Funds
                      </option>
                      <option value="usa">United States</option>
                      <option value="uk">United Kingdom</option>
                      <option value="canada">Canada</option>
                      <option value="australia">Australia</option>
                      <option value="germany">Germany</option>
                      <option value="france">France</option>
                      <option value="japan">Japan</option>
                      <option value="india">India</option>
                      <option value="uae">United Arab Emirates</option>
                      <option value="china">China</option>
                    </select>

                    <label htmlFor="managementCompany">
                      Management Company
                    </label>
                    <input
                      type="text"
                      id="managementCompany"
                      name="managementCompany"
                      placeholder="Enter Management Company"
                      value={formData.managementCompany}
                      onChange={handleInputChange}
                      required
                    />
                    <label htmlFor="countriesOfOperation">
                      Countries of Operation*:
                    </label>
                    <select
                      id="countriesOfOperation"
                      name="countriesOfOperation"
                      value={formData.countriesOfOperation}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Country</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="GB">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="IN">India</option>
                      <option value="CN">China</option>
                      <option value="DE">Germany</option>
                    </select>
                    <label htmlFor="jurisdiction">Jurisdiction</label>
                    <select
                      id="jurisdiction"
                      name="jurisdiction"
                      value={formData.jurisdiction}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Jurisdiction</option>
                      <option value="09">Federal</option>
                      <option value="08">State</option>
                      <option value="07">International</option>
                    </select>

                    <label htmlFor="trn">TRN (Tax Registration Number)</label>
                    <input
                      type="text"
                      id="trn"
                      name="trn"
                      placeholder="Enter TRN"
                      value={formData.trn}
                      onChange={handleInputChange}
                      required
                    />
                    <label htmlFor="licenseCategory">License Category*:</label>
                    <select
                      id="licenseCategory"
                      name="licenseCategory"
                      value={formData.licenseCategory}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select License Category</option>
                      <option value="11">Trade</option>
                      <option value="12">Service</option>
                      <option value="13">Manufacturing</option>
                      <option value="14">Retail</option>
                      <option value="15">Finance</option>
                    </select>

                    <label htmlFor="licensingAuthorityDetails">
                      Licensing Authority Details*:
                    </label>
                    <input
                      type="text"
                      id="licensingAuthorityDetails"
                      name="licensingAuthorityDetails"
                      placeholder="Enter Licensing Authority Details"
                      value={formData.licensingAuthorityDetails}
                      onChange={handleInputChange}
                      required
                    />
                    <label htmlFor="addressExpiryDate">
                      Address Expiry Date
                    </label>
                    <input
                      type="date"
                      id="addressExpiryDate"
                      name="addressExpiryDate"
                      value={formData.addressExpiryDate}
                      onChange={handleInputChange}
                      required
                    />
                  </>
                )}

                {/* Save Customer Button */}
                {/* <button
                  type="button"
                  className="save-customer-btn"
                  onClick={saveCustomer}
                >
                  Save Customer
                </button> */}
              </>
            )}{" "}
          </div>
        )}

        {step === 5 && (
          <div className="step">
            {/* //////////SHAREHOLDER DETAILS//// */}
            <h3
              className={`section-heading ${
                isShareholderDetCollapsed ? "collapsed" : ""
              }`}
              onClick={() => toggleSection("shareholderdetails")}
            >
              SHAREHOLDER DETAILS
              <span className="arrow">
                {isShareholderDetCollapsed ? "▼" : "▲"}
              </span>
            </h3>
            {!isShareholderDetCollapsed && (
              <div style={{ marginBottom: "20px" }}>
                <label style={{ fontWeight: "bold" }}>Select Type:</label>
                <br />
                {/* Flex Container for Radio Buttons */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    marginTop: "10px",
                  }}
                >
                  {/* Radio Button for Natural Person */}
                  <div style={{ marginRight: "20px" }}>
                    <input
                      type="radio"
                      id="naturalPerson"
                      name="entityType"
                      value="naturalPerson"
                      checked={formData.entityType === "naturalPerson"}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="naturalPerson">Natural Person</label>
                  </div>

                  {/* Radio Button for Legal Entities */}
                  <div style={{ marginRight: "20px" }}>
                    <input
                      type="radio"
                      id="legalEntities"
                      name="entityType"
                      value="legalEntities"
                      checked={formData.entityType === "legalEntities"}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="legalEntities">Legal Entities</label>
                  </div>

                  {/* Radio Button for Trust */}
                  <div>
                    <input
                      type="radio"
                      id="trust"
                      name="entityType"
                      value="trust"
                      checked={formData.entityType === "trust"}
                      onChange={handleInputChange}
                    />
                    <label htmlFor="trust">Trust</label>
                  </div>
                </div>
                {formData.entityType === "naturalPerson" && (
                  <>
                    {!isShareholderDetCollapsed &&
                      formData.customerType === "natural" && (
                        <>
                          <label htmlFor="fullname">Full Name*:</label>
                          <input
                            type="text"
                            id="fullname"
                            name="fullname"
                            placeholder="Enter Full Name"
                            value={formData.fullname}
                            onChange={handleInputChange}
                            required
                          />

                          <label htmlFor="alias">Alias</label>
                          <input
                            type="text"
                            id="alias"
                            name="alias"
                            placeholder="Enter Alias"
                            value={formData.alias}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="countryOfResidence">
                            Country of Residence*:
                          </label>
                          <select
                            id="countryOfResidence"
                            name="countryOfResidence"
                            value={formData.countryOfResidence}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Country</option>
                            <option value="usa">United States</option>
                            <option value="canada">Canada</option>
                            <option value="uk">United Kingdom</option>
                            <option value="uae">United Arab Emirates</option>
                            <option value="pakistan">Pakistan</option>
                            <option value="india">India</option>
                            <option value="australia">Australia</option>
                            <option value="germany">Germany</option>
                            <option value="france">France</option>
                            <option value="china">China</option>
                            <option value="japan">Japan</option>
                          </select>
                          <label htmlFor="nationality">Nationality*:</label>
                          <select
                            id="nationality"
                            name="nationality"
                            value={formData.nationality}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Nationality</option>
                            <option value="264">AFGHANISTAN</option>
                            <option value="525">ALAND ISLANDS</option>
                          </select>

                          <label htmlFor="dateOfBirth">Date of Birth</label>
                          <input
                            type="date"
                            id="dateOfBirth"
                            name="dateOfBirth"
                            value={
                              response.DateOfBirth.content
                                ? formatDate(response.DateOfBirth.content)
                                : formData.dateOfBirth
                            }
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="placeOfBirth">Place of Birth*:</label>
                          <select
                            id="placeOfBirth"
                            name="placeOfBirth"
                            value={formData.placeOfBirth}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Place of Birth</option>
                            <option value="lahore">Lahore</option>
                            <option value="karachi">Karachi</option>
                            <option value="islamabad">Islamabad</option>
                            <option value="abuDhabi">Abu Dhabi</option>
                            <option value="dubai">Dubai</option>
                            <option value="newYork">New York</option>
                            <option value="losAngeles">Los Angeles</option>
                            <option value="london">London</option>
                            <option value="paris">Paris</option>
                            <option value="beijing">Beijing</option>
                            <option value="tokyo">Tokyo</option>
                          </select>
                          <label htmlFor="customerPhone">Phone*:</label>
                          <input
                            type="tel"
                            id="customerPhone"
                            name="customerPhone"
                            placeholder="Enter Phone Number"
                            value={phoneNumber}
                            disabled
                            required
                          />
                          <label htmlFor="customerEmail">Email*:</label>
                          <input
                            type="email"
                            id="customerEmail"
                            name="customerEmail"
                            placeholder="Enter Email"
                            value={CSEmail}
                            disabled
                            required
                          />
                          <label htmlFor="address">Address*</label>
                          <input
                            type="text"
                            id="address"
                            name="address"
                            placeholder="Enter Address"
                            value={formData.address}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="sourceOfFunds">
                            Source of Funds*:
                          </label>
                          <select
                            id="sourceOfFunds"
                            name="sourceOfFunds"
                            value={formData.sourceOfFunds}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Source of Funds</option>
                            <option value="01">Business Income</option>
                            <option value="02">Investment Income</option>
                            <option value="03">Inheritance</option>
                            <option value="04">Salary</option>
                            <option value="05">Savings</option>
                          </select>

                          <label htmlFor="sourceOfWealth">
                            Source of Wealth*:
                          </label>
                          <select
                            id="sourceOfWealth"
                            name="sourceOfWealth"
                            value={formData.sourceOfWealth}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Source of Wealth</option>
                            <option value="1">INHERITANCE</option>
                            <option value="2">DIVIDEND</option>
                          </select>
                          <label htmlFor="occupation">Occupation*:</label>
                          <select
                            id="occupation"
                            name="occupation"
                            value={formData.occupation}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Occupation</option>
                            <option value="1329">Teacher</option>
                            <option value="1330">Engineer</option>
                            <option value="1331">Doctor</option>
                            <option value="1332">Business Owner</option>
                            <option value="1333">Lawyer</option>
                            <option value="1334">Artist</option>
                          </select>
                          <label htmlFor="income">
                            Expected Income Range Annually*:
                          </label>
                          <input
                            type="number"
                            id="income"
                            name="income"
                            placeholder="Enter expected income (e.g., 50000)"
                            value={formData.income}
                            onChange={handleInputChange}
                            required
                          />

                          <label htmlFor="pep">
                            Politically Exposed Person (PEP)*:
                          </label>
                          <select
                            id="pep"
                            name="pep"
                            value={formData.pep}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Is the person a PEP?</option>
                            <option value="yes">Yes</option>
                            <option value="no">No</option>
                          </select>
                          <label htmlFor="shareholding">% Shareholding*:</label>
                          <input
                            type="number"
                            id="shareholding"
                            name="shareholding"
                            placeholder="Enter % Shareholding (e.g., -10)"
                            value={formData.shareholding}
                            onChange={(e) => {
                              const value = Number(e.target.value); // Allow negative values
                              setFormData({ ...formData, shareholding: value });
                            }}
                            required
                            style={{
                              width: "100%",
                              padding: "8px",
                              margin: "5px 0",
                              border: "1px solid #ccc",
                              borderRadius: "4px",
                            }} // Basic styling
                          />
                          <label htmlFor="dualNationality">
                            Dual Nationality*:
                          </label>
                          <select
                            id="dualNationality"
                            name="dualNationality"
                            value={formData.dualNationality}
                            onChange={handleInputChange}
                            required
                            style={{
                              width: "100%",
                              padding: "8px",
                              margin: "5px 0",
                              border: "1px solid #ccc",
                              borderRadius: "4px",
                            }} // Basic styling
                          >
                            <option value="">Select a Country</option>

                            <option value="264">AFGHANISTAN</option>
                            <option value="525">ALAND ISLANDS</option>
                            {/* Add more countries as needed */}
                          </select>

                          <div style={{ display: "flex", gap: "20px" }}>
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                              }}
                            >
                              <label htmlFor="isDirector">Is Director?</label>
                              <input
                                type="checkbox"
                                id="isDirector"
                                name="isDirector"
                                checked={formData.isDirector}
                                onChange={handleCheckboxInputChange}
                                style={{ marginTop: "8px" }} // Optional spacing
                              />
                            </div>

                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                              }}
                            >
                              <label htmlFor="isUBO">Is UBO?</label>
                              <input
                                type="checkbox"
                                id="isUBO"
                                name="isUBO"
                                checked={formData.isUBO}
                                onChange={handleCheckboxInputChange}
                                style={{ marginTop: "8px" }} // Optional spacing
                              />
                            </div>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              flexWrap: "wrap",
                              alignItems: "center",
                              marginBottom: "20px",
                            }}
                          >
                            {/* ID Type Dropdown */}
                            <div
                              style={{ flex: "1 1 25%", marginRight: "10px" }}
                            >
                              <label htmlFor="idType">ID Type*:</label>
                              <select
                                id="idType"
                                name="idType"
                                value={formData.idType}
                                onChange={handleInputChange}
                                required
                                style={{
                                  width: "100%",
                                  padding: "8px",
                                  border: "1px solid #ccc",
                                  borderRadius: "4px",
                                }}
                              >
                                <option value="">Select ID Type</option>
                                <option value="4">Emirates ID</option>
                                <option value="5">Passport</option>

                                {/* Add more ID types as needed */}
                              </select>
                            </div>

                            {/* Number Input Field */}
                            <div
                              style={{ flex: "1 1 25%", marginRight: "10px" }}
                            >
                              <label htmlFor="idNumber">ID Number*:</label>
                              <input
                                type="text"
                                id="idNumber"
                                name="idNumber"
                                placeholder="Enter ID Number"
                                value={formData.idNumber}
                                onChange={handleInputChange}
                                required
                                style={{
                                  width: "100%",
                                  padding: "8px",
                                  border: "1px solid #ccc",
                                  borderRadius: "4px",
                                }}
                              />
                            </div>

                            {/* ID Expiry Datepicker */}
                            <div
                              style={{ flex: "1 1 25%", marginRight: "10px" }}
                            >
                              <label htmlFor="idExpiryDate">ID Expiry*:</label>
                              <input
                                type="date"
                                id="idExpiryDate"
                                name="idExpiryDate"
                                value={formData.idExpiryDate}
                                onChange={handleInputChange}
                                required
                                style={{
                                  width: "100%",
                                  padding: "8px",
                                  border: "1px solid #ccc",
                                  borderRadius: "4px",
                                }}
                              />
                            </div>

                            {/* ID Place of Issue Dropdown */}
                            <div style={{ flex: "1 1 25%" }}>
                              <label htmlFor="idPlaceOfIssue">
                                ID Place of Issue*:
                              </label>
                              <select
                                id="idPlaceOfIssue"
                                name="idPlaceOfIssue"
                                value={formData.idPlaceOfIssue}
                                onChange={handleInputChange}
                                required
                                style={{
                                  width: "100%",
                                  padding: "8px",
                                  border: "1px solid #ccc",
                                  borderRadius: "4px",
                                }}
                              >
                                <option value="">Select Place of Issue</option>
                                <option value="usa">United States</option>
                                <option value="canada">Canada</option>
                                <option value="uae">
                                  United Arab Emirates
                                </option>
                                <option value="pakistan">Pakistan</option>
                                <option value="india">India</option>
                                {/* Add more places as needed */}
                              </select>
                            </div>
                          </div>
                        </>
                      )}
                    {!isShareholderDetCollapsed &&
                      formData.customerType === "legal" && (
                        <>
                          <label htmlFor="legalName">Legal Name*:</label>
                          <input
                            type="text"
                            id="legalName"
                            name="legalName"
                            placeholder="Enter Legal Name"
                            value={formData.legalName}
                            onChange={handleInputChange}
                            required
                          />

                          <label htmlFor="businessActivity">
                            Business Activity*:
                          </label>
                          <select
                            id="businessActivity"
                            name="businessActivity"
                            value={formData.businessActivity}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Business Activity</option>
                            <option value="retail">Retail</option>
                            <option value="wholesale">Wholesale</option>
                            <option value="manufacturing">Manufacturing</option>
                            <option value="service">Service Provider</option>
                            <option value="construction">Construction</option>
                            <option value="it">Information Technology</option>
                            <option value="finance">Finance</option>
                          </select>
                          <label htmlFor="incorporationDate">
                            Date of Incorporation*:
                          </label>
                          <input
                            type="date"
                            id="incorporationDate"
                            name="incorporationDate"
                            value={formData.incorporationDate}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="countryIncorporation">
                            Country of Incorporation*:
                          </label>
                          <select
                            id="countryIncorporation"
                            name="countryIncorporation"
                            value={formData.countryIncorporation}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Country</option>
                            <option value="US">United States</option>
                            <option value="CA">Canada</option>
                            <option value="GB">United Kingdom</option>
                            <option value="AU">Australia</option>
                            <option value="IN">India</option>
                            <option value="CN">China</option>
                            <option value="DE">Germany</option>
                          </select>
                          <label htmlFor="licenseType">License Type*:</label>
                          <select
                            id="licenseType"
                            name="licenseType"
                            value={formData.licenseType}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select License Type</option>
                            <option value="1">Business License</option>
                            <option value="2">Professional License</option>
                            <option value="3">Trading License</option>
                            <option value="4">Freelance License</option>
                            <option value="5">Industrial License</option>
                            <option value="6">Commercial License</option>
                          </select>
                          <label htmlFor="licenseNumber">
                            License Number*:
                          </label>
                          <input
                            type="text"
                            id="licenseNumber"
                            name="licenseNumber"
                            placeholder="Enter License Number"
                            value={formData.licenseNumber}
                            onChange={handleInputChange}
                            required
                          />

                          <label htmlFor="registeredOfficeAddress">
                            Registered Office Address
                          </label>
                          <input
                            type="text"
                            id="registeredOfficeAddress"
                            name="registeredOfficeAddress"
                            placeholder="Enter Registered Office Address"
                            value={formData.registeredOfficeAddress}
                            onChange={handleInputChange}
                            required
                          />

                          <label htmlFor="sourceOfFundsCountry">
                            Source of Funds Country*:
                          </label>
                          <select
                            id="sourceOfFundsCountry"
                            name="sourceOfFundsCountry"
                            value={formData.sourceOfFundsCountry}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">
                              Select Country of Source of Funds
                            </option>
                            <option value="usa">United States</option>
                            <option value="uk">United Kingdom</option>
                            <option value="canada">Canada</option>
                            <option value="australia">Australia</option>
                            <option value="germany">Germany</option>
                            <option value="france">France</option>
                            <option value="japan">Japan</option>
                            <option value="india">India</option>
                            <option value="uae">United Arab Emirates</option>
                            <option value="china">China</option>
                          </select>

                          <label htmlFor="managementCompany">
                            Management Company
                          </label>
                          <input
                            type="text"
                            id="managementCompany"
                            name="managementCompany"
                            placeholder="Enter Management Company"
                            value={formData.managementCompany}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="countriesOfOperation">
                            Countries of Operation*:
                          </label>
                          <select
                            id="countriesOfOperation"
                            name="countriesOfOperation"
                            value={formData.countriesOfOperation}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Country</option>
                            <option value="US">United States</option>
                            <option value="CA">Canada</option>
                            <option value="GB">United Kingdom</option>
                            <option value="AU">Australia</option>
                            <option value="IN">India</option>
                            <option value="CN">China</option>
                            <option value="DE">Germany</option>
                          </select>
                          <label htmlFor="jurisdiction">Jurisdiction</label>
                          <select
                            id="jurisdiction"
                            name="jurisdiction"
                            value={formData.jurisdiction}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Jurisdiction</option>
                            <option value="09">Federal</option>
                            <option value="08">State</option>
                            <option value="07">International</option>
                          </select>

                          <label htmlFor="trn">
                            TRN (Tax Registration Number)
                          </label>
                          <input
                            type="text"
                            id="trn"
                            name="trn"
                            placeholder="Enter TRN"
                            value={formData.trn}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="licenseCategory">
                            License Category*:
                          </label>
                          <select
                            id="licenseCategory"
                            name="licenseCategory"
                            value={formData.licenseCategory}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select License Category</option>
                            <option value="11">Trade</option>
                            <option value="12">Service</option>
                            <option value="13">Manufacturing</option>
                            <option value="14">Retail</option>
                            <option value="15">Finance</option>
                          </select>

                          <label htmlFor="licensingAuthorityDetails">
                            Licensing Authority Details*:
                          </label>
                          <input
                            type="text"
                            id="licensingAuthorityDetails"
                            name="licensingAuthorityDetails"
                            placeholder="Enter Licensing Authority Details"
                            value={formData.licensingAuthorityDetails}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="addressExpiryDate">
                            Address Expiry Date
                          </label>
                          <input
                            type="date"
                            id="addressExpiryDate"
                            name="addressExpiryDate"
                            value={formData.addressExpiryDate}
                            onChange={handleInputChange}
                            required
                          />
                        </>
                      )}
                  </>
                )}{" "}
                {formData.entityType === "legalEntities" && (
                  <>
                    {!isShareholderDetCollapsed &&
                      formData.customerType === "natural" && (
                        <>
                          <label htmlFor="legalname">Legal Name*:</label>
                          <input
                            type="text"
                            id="legalname"
                            name="legalname"
                            placeholder="Enter Legal Name"
                            value={formData.legalname}
                            onChange={handleInputChange}
                            required
                          />

                          <label htmlFor="alias">Alias</label>
                          <input
                            type="text"
                            id="alias"
                            name="alias"
                            placeholder="Enter Alias"
                            value={formData.alias}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="dateOfIncorporation">
                            Date of Incorporation
                          </label>
                          <input
                            type="date"
                            id="dateOfIncorporation"
                            name="dateOfIncorporation"
                            value={
                              response.DateOfIncorporation?.content
                                ? formatDate(
                                    response.DateOfIncorporation.content
                                  )
                                : formData.dateOfIncorporation
                            }
                            onChange={handleInputChange}
                            required
                          />

                          <label htmlFor="countryOfIncorporation">
                            Country of Incorporation*:
                          </label>
                          <select
                            id="countryOfIncorporation"
                            name="countryOfIncorporation"
                            value={formData.countryOfIncorporation}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Country</option>
                            <option value="usa">United States</option>
                            <option value="canada">Canada</option>
                            <option value="uk">United Kingdom</option>
                            <option value="uae">United Arab Emirates</option>
                            <option value="pakistan">Pakistan</option>
                            <option value="india">India</option>
                            <option value="australia">Australia</option>
                            <option value="germany">Germany</option>
                            <option value="france">France</option>
                            <option value="china">China</option>
                            <option value="japan">Japan</option>
                          </select>

                          <label htmlFor="type">Type*:</label>
                          <select
                            id="type"
                            name="type"
                            value={formData.type}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Type</option>
                            <option value="classA">Class A</option>
                            <option value="classB">Class B</option>
                          </select>
                          <label htmlFor="licenseType">License Type*:</label>
                          <select
                            id="licenseType"
                            name="licenseType"
                            value={formData.licenseType}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select License Type</option>
                            <option value="classA">Class A</option>
                            <option value="classB">Class B</option>
                          </select>
                          <label htmlFor="licenseNumber">
                            License Number*:
                          </label>
                          <input
                            type="text"
                            id="licenseNumber"
                            name="licenseNumber"
                            placeholder="Enter License Number"
                            value={formData.licenseNumber}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="issueDate">Issue Date*:</label>
                          <input
                            type="date"
                            id="issueDate"
                            name="issueDate"
                            value={formData.issueDate}
                            onChange={handleInputChange}
                            required
                          />
                          <label
                            htmlFor="expiryDate"
                            style={{ marginLeft: "20px" }}
                          >
                            Expiry Date*:
                          </label>
                          <input
                            type="date"
                            id="expiryDate"
                            name="expiryDate"
                            value={formData.expiryDate}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="businessActivity">
                            Business Activity*:
                          </label>
                          <select
                            id="businessActivity"
                            name="businessActivity"
                            value={formData.businessActivity}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Business Activity</option>
                            <option value="manufacturing">Manufacturing</option>
                            <option value="retail">Retail</option>
                            <option value="wholesale">Wholesale</option>
                            <option value="services">Services</option>
                            <option value="construction">Construction</option>
                            <option value="technology">Technology</option>
                            <option value="consulting">Consulting</option>
                            <option value="realEstate">Real Estate</option>
                          </select>
                          <label htmlFor="countriesOfOperation">
                            Countries of Operation*:
                          </label>
                          <select
                            id="countriesOfOperation"
                            name="countriesOfOperation"
                            value={formData.countriesOfOperation}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Country</option>
                            <option value="usa">United States</option>
                            <option value="canada">Canada</option>
                            <option value="uk">United Kingdom</option>
                            <option value="uae">United Arab Emirates</option>
                            <option value="pakistan">Pakistan</option>
                            <option value="india">India</option>
                            <option value="australia">Australia</option>
                            <option value="germany">Germany</option>
                            <option value="france">France</option>
                            <option value="china">China</option>
                            <option value="japan">Japan</option>
                          </select>

                          <label htmlFor="sourceOfFunds">
                            Source of Funds*:
                          </label>
                          <select
                            id="sourceOfFunds"
                            name="sourceOfFunds"
                            value={formData.sourceOfFunds}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Source of Funds</option>
                            <option value="01">Business Income</option>
                            <option value="02">Investment Income</option>
                            <option value="03">Inheritance</option>
                            <option value="04">Salary</option>
                            <option value="05">Savings</option>
                          </select>
                          <label htmlFor="registeredOfficeAddress">
                            Registered Office Address*:
                          </label>
                          <input
                            type="text"
                            id="registeredOfficeAddress"
                            name="registeredOfficeAddress"
                            placeholder="Enter Registered Office Address"
                            value={formData.registeredOfficeAddress}
                            onChange={handleInputChange}
                            required
                          />

                          <label htmlFor="countriesOfSourceOfFunds">
                            Countries of Source of Funds*:
                          </label>
                          <select
                            id="countriesOfSourceOfFunds"
                            name="countriesOfSourceOfFunds"
                            value={formData.countriesOfSourceOfFunds}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Country</option>
                            <option value="usa">United States</option>
                            <option value="canada">Canada</option>
                            <option value="uk">United Kingdom</option>
                            <option value="uae">United Arab Emirates</option>
                            <option value="pakistan">Pakistan</option>
                            <option value="india">India</option>
                            <option value="australia">Australia</option>
                            <option value="germany">Germany</option>
                            <option value="france">France</option>
                            <option value="china">China</option>
                            <option value="japan">Japan</option>
                          </select>
                          <label htmlFor="customerEmail">Email*:</label>
                          <input
                            type="email"
                            id="customerEmail"
                            name="customerEmail"
                            placeholder="Enter Email"
                            value={CSEmail}
                            disabled
                            required
                          />
                          <label htmlFor="customerPhone">Phone*:</label>
                          <input
                            type="tel"
                            id="customerPhone"
                            name="customerPhone"
                            placeholder="Enter Phone Number"
                            value={phoneNumber}
                            disabled
                            required
                          />
                          <label htmlFor="otherDetails">Other Details:</label>
                          <input
                            type="text"
                            id="otherDetails"
                            name="otherDetails"
                            placeholder="Enter any other details"
                            value={formData.otherDetails}
                            onChange={handleInputChange}
                          />

                          <label htmlFor="shareholding">% Shareholding*:</label>
                          <input
                            type="number"
                            id="shareholding"
                            name="shareholding"
                            placeholder="Enter % Shareholding (e.g., -10)"
                            value={formData.shareholding}
                            onChange={(e) => {
                              const value = Number(e.target.value); // Allow negative values
                              setFormData({ ...formData, shareholding: value });
                            }}
                            required
                            style={{
                              width: "100%",
                              padding: "8px",
                              margin: "5px 0",
                              border: "1px solid #ccc",
                              borderRadius: "4px",
                            }} // Basic styling
                          />
                        </>
                      )}
                    {!isShareholderDetCollapsed &&
                      formData.customerType === "legal" && (
                        <>
                          <label htmlFor="legalName">Legal Name*:</label>
                          <input
                            type="text"
                            id="legalName"
                            name="legalName"
                            placeholder="Enter Legal Name"
                            value={formData.legalName}
                            onChange={handleInputChange}
                            required
                          />

                          <label htmlFor="businessActivity">
                            Business Activity*:
                          </label>
                          <select
                            id="businessActivity"
                            name="businessActivity"
                            value={formData.businessActivity}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Business Activity</option>
                            <option value="retail">Retail</option>
                            <option value="wholesale">Wholesale</option>
                            <option value="manufacturing">Manufacturing</option>
                            <option value="service">Service Provider</option>
                            <option value="construction">Construction</option>
                            <option value="it">Information Technology</option>
                            <option value="finance">Finance</option>
                          </select>
                          <label htmlFor="incorporationDate">
                            Date of Incorporation*:
                          </label>
                          <input
                            type="date"
                            id="incorporationDate"
                            name="incorporationDate"
                            value={formData.incorporationDate}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="countryIncorporation">
                            Country of Incorporation*:
                          </label>
                          <select
                            id="countryIncorporation"
                            name="countryIncorporation"
                            value={formData.countryIncorporation}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Country</option>
                            <option value="US">United States</option>
                            <option value="CA">Canada</option>
                            <option value="GB">United Kingdom</option>
                            <option value="AU">Australia</option>
                            <option value="IN">India</option>
                            <option value="CN">China</option>
                            <option value="DE">Germany</option>
                          </select>
                          <label htmlFor="licenseType">License Type*:</label>
                          <select
                            id="licenseType"
                            name="licenseType"
                            value={formData.licenseType}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select License Type</option>
                            <option value="1">Business License</option>
                            <option value="2">Professional License</option>
                            <option value="3">Trading License</option>
                            <option value="4">Freelance License</option>
                            <option value="5">Industrial License</option>
                            <option value="6">Commercial License</option>
                          </select>
                          <label htmlFor="licenseNumber">
                            License Number*:
                          </label>
                          <input
                            type="text"
                            id="licenseNumber"
                            name="licenseNumber"
                            placeholder="Enter License Number"
                            value={formData.licenseNumber}
                            onChange={handleInputChange}
                            required
                          />

                          <label htmlFor="registeredOfficeAddress">
                            Registered Office Address
                          </label>
                          <input
                            type="text"
                            id="registeredOfficeAddress"
                            name="registeredOfficeAddress"
                            placeholder="Enter Registered Office Address"
                            value={formData.registeredOfficeAddress}
                            onChange={handleInputChange}
                            required
                          />

                          <label htmlFor="sourceOfFundsCountry">
                            Source of Funds Country*:
                          </label>
                          <select
                            id="sourceOfFundsCountry"
                            name="sourceOfFundsCountry"
                            value={formData.sourceOfFundsCountry}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">
                              Select Country of Source of Funds
                            </option>
                            <option value="usa">United States</option>
                            <option value="uk">United Kingdom</option>
                            <option value="canada">Canada</option>
                            <option value="australia">Australia</option>
                            <option value="germany">Germany</option>
                            <option value="france">France</option>
                            <option value="japan">Japan</option>
                            <option value="india">India</option>
                            <option value="uae">United Arab Emirates</option>
                            <option value="china">China</option>
                          </select>

                          <label htmlFor="managementCompany">
                            Management Company
                          </label>
                          <input
                            type="text"
                            id="managementCompany"
                            name="managementCompany"
                            placeholder="Enter Management Company"
                            value={formData.managementCompany}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="countriesOfOperation">
                            Countries of Operation*:
                          </label>
                          <select
                            id="countriesOfOperation"
                            name="countriesOfOperation"
                            value={formData.countriesOfOperation}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Country</option>
                            <option value="US">United States</option>
                            <option value="CA">Canada</option>
                            <option value="GB">United Kingdom</option>
                            <option value="AU">Australia</option>
                            <option value="IN">India</option>
                            <option value="CN">China</option>
                            <option value="DE">Germany</option>
                          </select>
                          <label htmlFor="jurisdiction">Jurisdiction</label>
                          <select
                            id="jurisdiction"
                            name="jurisdiction"
                            value={formData.jurisdiction}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Jurisdiction</option>
                            <option value="09">Federal</option>
                            <option value="08">State</option>
                            <option value="07">International</option>
                          </select>

                          <label htmlFor="trn">
                            TRN (Tax Registration Number)
                          </label>
                          <input
                            type="text"
                            id="trn"
                            name="trn"
                            placeholder="Enter TRN"
                            value={formData.trn}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="licenseCategory">
                            License Category*:
                          </label>
                          <select
                            id="licenseCategory"
                            name="licenseCategory"
                            value={formData.licenseCategory}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select License Category</option>
                            <option value="11">Trade</option>
                            <option value="12">Service</option>
                            <option value="13">Manufacturing</option>
                            <option value="14">Retail</option>
                            <option value="15">Finance</option>
                          </select>

                          <label htmlFor="licensingAuthorityDetails">
                            Licensing Authority Details*:
                          </label>
                          <input
                            type="text"
                            id="licensingAuthorityDetails"
                            name="licensingAuthorityDetails"
                            placeholder="Enter Licensing Authority Details"
                            value={formData.licensingAuthorityDetails}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="addressExpiryDate">
                            Address Expiry Date
                          </label>
                          <input
                            type="date"
                            id="addressExpiryDate"
                            name="addressExpiryDate"
                            value={formData.addressExpiryDate}
                            onChange={handleInputChange}
                            required
                          />
                        </>
                      )}
                  </>
                )}{" "}
                {formData.entityType === "trust" && (
                  <>
                    {!isShareholderDetCollapsed &&
                      formData.customerType === "natural" && (
                        <>
                          <label htmlFor="fullnametrust">
                            Full Name Of TRUST*:
                          </label>
                          <input
                            type="text"
                            id="fullnametrust"
                            name="fullnametrust"
                            placeholder="Enter Full Name of Trust"
                            value={formData.fullnametrust}
                            onChange={handleInputChange}
                            required
                          />

                          <label htmlFor="alias">Alias</label>
                          <input
                            type="text"
                            id="alias"
                            name="alias"
                            placeholder="Enter Alias"
                            value={formData.alias}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="trustRegistered">
                            Trust Registered*:
                          </label>
                          <select
                            id="trustRegistered"
                            name="trustRegistered"
                            value={formData.trustRegistered}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Option</option>
                            <option value="yes">Yes</option>
                            <option value="no">No</option>
                          </select>
                          <label htmlFor="typeOfTrust">Type of Trust*:</label>
                          <select
                            id="typeOfTrust"
                            name="typeOfTrust"
                            value={formData.typeOfTrust}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Type of Trust</option>
                            <option value="discretionary">
                              Discretionary Trust
                            </option>
                            <option value="bare">Bare Trust</option>
                            <option value="charitable">Charitable Trust</option>
                            <option value="family">Family Trust</option>
                            <option value="unit">Unit Trust</option>
                            <option value="fixed">Fixed Trust</option>
                          </select>
                          <label htmlFor="jurisdictionOfLaw">
                            Jurisdiction of Law*:
                          </label>
                          <select
                            id="jurisdictionOfLaw"
                            name="jurisdictionOfLaw"
                            value={formData.jurisdictionOfLaw}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Jurisdiction</option>
                            <option value="usa">United States</option>
                            <option value="uk">United Kingdom</option>
                            <option value="uae">United Arab Emirates</option>
                            <option value="canada">Canada</option>
                            <option value="australia">Australia</option>
                            <option value="germany">Germany</option>
                            <option value="france">France</option>
                            <option value="china">China</option>
                            <option value="india">India</option>
                            <option value="japan">Japan</option>
                          </select>
                          <label htmlFor="registeredAddress">
                            Registered Address*:
                          </label>
                          <input
                            type="text"
                            id="registeredAddress"
                            name="registeredAddress"
                            placeholder="Enter Registered Address"
                            value={formData.registeredAddress}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="trusteeName">Name of Trustee*:</label>
                          <input
                            type="text"
                            id="trusteeName"
                            name="trusteeName"
                            placeholder="Enter Name of Trustee"
                            value={formData.trusteeName}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="trusteeType">Trustee Type*:</label>
                          <select
                            id="trusteeType"
                            name="trusteeType"
                            value={formData.trusteeType}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Trustee Type</option>
                            <option value="individual">Individual</option>
                            <option value="corporate">Corporate</option>
                            <option value="government">Government</option>
                            <option value="non-profit">
                              Non-Profit Organization
                            </option>
                          </select>
                        </>
                      )}
                    {!isShareholderDetCollapsed &&
                      formData.customerType === "legal" && (
                        <>
                          <label htmlFor="legalName">Legal Name*:</label>
                          <input
                            type="text"
                            id="legalName"
                            name="legalName"
                            placeholder="Enter Legal Name"
                            value={formData.legalName}
                            onChange={handleInputChange}
                            required
                          />

                          <label htmlFor="businessActivity">
                            Business Activity*:
                          </label>
                          <select
                            id="businessActivity"
                            name="businessActivity"
                            value={formData.businessActivity}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Business Activity</option>
                            <option value="retail">Retail</option>
                            <option value="wholesale">Wholesale</option>
                            <option value="manufacturing">Manufacturing</option>
                            <option value="service">Service Provider</option>
                            <option value="construction">Construction</option>
                            <option value="it">Information Technology</option>
                            <option value="finance">Finance</option>
                          </select>
                          <label htmlFor="incorporationDate">
                            Date of Incorporation*:
                          </label>
                          <input
                            type="date"
                            id="incorporationDate"
                            name="incorporationDate"
                            value={formData.incorporationDate}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="countryIncorporation">
                            Country of Incorporation*:
                          </label>
                          <select
                            id="countryIncorporation"
                            name="countryIncorporation"
                            value={formData.countryIncorporation}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Country</option>
                            <option value="US">United States</option>
                            <option value="CA">Canada</option>
                            <option value="GB">United Kingdom</option>
                            <option value="AU">Australia</option>
                            <option value="IN">India</option>
                            <option value="CN">China</option>
                            <option value="DE">Germany</option>
                          </select>
                          <label htmlFor="licenseType">License Type*:</label>
                          <select
                            id="licenseType"
                            name="licenseType"
                            value={formData.licenseType}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select License Type</option>
                            <option value="1">Business License</option>
                            <option value="2">Professional License</option>
                            <option value="3">Trading License</option>
                            <option value="4">Freelance License</option>
                            <option value="5">Industrial License</option>
                            <option value="6">Commercial License</option>
                          </select>
                          <label htmlFor="licenseNumber">
                            License Number*:
                          </label>
                          <input
                            type="text"
                            id="licenseNumber"
                            name="licenseNumber"
                            placeholder="Enter License Number"
                            value={formData.licenseNumber}
                            onChange={handleInputChange}
                            required
                          />

                          <label htmlFor="registeredOfficeAddress">
                            Registered Office Address
                          </label>
                          <input
                            type="text"
                            id="registeredOfficeAddress"
                            name="registeredOfficeAddress"
                            placeholder="Enter Registered Office Address"
                            value={formData.registeredOfficeAddress}
                            onChange={handleInputChange}
                            required
                          />

                          <label htmlFor="sourceOfFundsCountry">
                            Source of Funds Country*:
                          </label>
                          <select
                            id="sourceOfFundsCountry"
                            name="sourceOfFundsCountry"
                            value={formData.sourceOfFundsCountry}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">
                              Select Country of Source of Funds
                            </option>
                            <option value="usa">United States</option>
                            <option value="uk">United Kingdom</option>
                            <option value="canada">Canada</option>
                            <option value="australia">Australia</option>
                            <option value="germany">Germany</option>
                            <option value="france">France</option>
                            <option value="japan">Japan</option>
                            <option value="india">India</option>
                            <option value="uae">United Arab Emirates</option>
                            <option value="china">China</option>
                          </select>

                          <label htmlFor="managementCompany">
                            Management Company
                          </label>
                          <input
                            type="text"
                            id="managementCompany"
                            name="managementCompany"
                            placeholder="Enter Management Company"
                            value={formData.managementCompany}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="countriesOfOperation">
                            Countries of Operation*:
                          </label>
                          <select
                            id="countriesOfOperation"
                            name="countriesOfOperation"
                            value={formData.countriesOfOperation}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Country</option>
                            <option value="US">United States</option>
                            <option value="CA">Canada</option>
                            <option value="GB">United Kingdom</option>
                            <option value="AU">Australia</option>
                            <option value="IN">India</option>
                            <option value="CN">China</option>
                            <option value="DE">Germany</option>
                          </select>
                          <label htmlFor="jurisdiction">Jurisdiction</label>
                          <select
                            id="jurisdiction"
                            name="jurisdiction"
                            value={formData.jurisdiction}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Jurisdiction</option>
                            <option value="09">Federal</option>
                            <option value="08">State</option>
                            <option value="07">International</option>
                          </select>

                          <label htmlFor="trn">
                            TRN (Tax Registration Number)
                          </label>
                          <input
                            type="text"
                            id="trn"
                            name="trn"
                            placeholder="Enter TRN"
                            value={formData.trn}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="licenseCategory">
                            License Category*:
                          </label>
                          <select
                            id="licenseCategory"
                            name="licenseCategory"
                            value={formData.licenseCategory}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select License Category</option>
                            <option value="11">Trade</option>
                            <option value="12">Service</option>
                            <option value="13">Manufacturing</option>
                            <option value="14">Retail</option>
                            <option value="15">Finance</option>
                          </select>

                          <label htmlFor="licensingAuthorityDetails">
                            Licensing Authority Details*:
                          </label>
                          <input
                            type="text"
                            id="licensingAuthorityDetails"
                            name="licensingAuthorityDetails"
                            placeholder="Enter Licensing Authority Details"
                            value={formData.licensingAuthorityDetails}
                            onChange={handleInputChange}
                            required
                          />
                          <label htmlFor="addressExpiryDate">
                            Address Expiry Date
                          </label>
                          <input
                            type="date"
                            id="addressExpiryDate"
                            name="addressExpiryDate"
                            value={formData.addressExpiryDate}
                            onChange={handleInputChange}
                            required
                          />
                        </>
                      )}
                  </>
                )}{" "}
                <button
                  type="button"
                  className="save-customer-btn"
                  onClick={saveCustomer}
                >
                  Save Shareholder
                </button>
              </div>
            )}
            {/* //////////DIRECTOR DETAILS//// */}
            <h3
              className={`section-heading ${
                isDirectorDetCollapsed ? "collapsed" : ""
              }`}
              onClick={() => toggleSection("directordetails")}
            >
              DIRECTOR DETAILS
              <span className="arrow">
                {isDirectorDetCollapsed ? "▼" : "▲"}
              </span>
            </h3>
            {!isDirectorDetCollapsed && (
              <>
                <label htmlFor="fullname">Full Name*:</label>
                <input
                  type="text"
                  id="fullname"
                  name="fullname"
                  placeholder="Enter Full Name"
                  value={formData.fullname}
                  onChange={handleInputChange}
                  required
                />

                <label htmlFor="alias">Alias</label>
                <input
                  type="text"
                  id="alias"
                  name="alias"
                  placeholder="Enter Alias"
                  value={formData.alias}
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="countryOfResidence">
                  Country of Residence*:
                </label>
                <select
                  id="countryOfResidence"
                  name="countryOfResidence"
                  value={formData.countryOfResidence}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Country</option>
                  <option value="usa">United States</option>
                  <option value="canada">Canada</option>
                  <option value="uk">United Kingdom</option>
                  <option value="uae">United Arab Emirates</option>
                  <option value="pakistan">Pakistan</option>
                  <option value="india">India</option>
                  <option value="australia">Australia</option>
                  <option value="germany">Germany</option>
                  <option value="france">France</option>
                  <option value="china">China</option>
                  <option value="japan">Japan</option>
                </select>
                <label htmlFor="nationality">Nationality*:</label>
                <select
                  id="nationality"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Nationality</option>
                  <option value="usa">American</option>
                  <option value="canadian">Canadian</option>
                  <option value="british">British</option>
                  <option value="emirati">Emirati</option>
                  <option value="pakistani">Pakistani</option>
                  <option value="indian">Indian</option>
                  <option value="australian">Australian</option>
                  <option value="german">German</option>
                  <option value="french">French</option>
                  <option value="chinese">Chinese</option>
                  <option value="japanese">Japanese</option>
                </select>

                <label htmlFor="dateOfBirth">Date of Birth</label>
                <input
                  type="date"
                  id="dateOfBirth"
                  name="dateOfBirth"
                  value={
                    response.DateOfBirth.content
                      ? formatDate(response.DateOfBirth.content)
                      : formData.dateOfBirth
                  }
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="customerPhone">Phone*:</label>
                <input
                  type="tel"
                  id="customerPhone"
                  name="customerPhone"
                  placeholder="Enter Phone Number"
                  value={phoneNumber}
                  disabled
                  required
                />
                <label htmlFor="placeOfBirth">Place of Birth*:</label>
                <select
                  id="placeOfBirth"
                  name="placeOfBirth"
                  value={formData.placeOfBirth}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Place of Birth</option>
                  <option value="lahore">Lahore</option>
                  <option value="karachi">Karachi</option>
                  <option value="islamabad">Islamabad</option>
                  <option value="abuDhabi">Abu Dhabi</option>
                  <option value="dubai">Dubai</option>
                  <option value="newYork">New York</option>
                  <option value="losAngeles">Los Angeles</option>
                  <option value="london">London</option>
                  <option value="paris">Paris</option>
                  <option value="beijing">Beijing</option>
                  <option value="tokyo">Tokyo</option>
                </select>

                <label htmlFor="customerEmail">Email*:</label>
                <input
                  type="email"
                  id="customerEmail"
                  name="customerEmail"
                  placeholder="Enter Email"
                  value={CSEmail}
                  disabled
                  required
                />
                <label htmlFor="address">Address*</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  placeholder="Enter Address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="city">City*:</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  placeholder="Enter City"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="occupation">Occupation*:</label>
                <select
                  id="occupation"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Occupation</option>
                  <option value="teacher">Teacher</option>
                  <option value="engineer">Engineer</option>
                  <option value="doctor">Doctor</option>
                  <option value="businessOwner">Business Owner</option>
                  <option value="lawyer">Lawyer</option>
                  <option value="artist">Artist</option>
                  <option value="accountant">Accountant</option>
                  <option value="consultant">Consultant</option>
                  <option value="nurse">Nurse</option>
                  <option value="developer">Developer</option>
                  <option value="manager">Manager</option>
                </select>

                <label htmlFor="pep">Politically Exposed Person (PEP)*:</label>
                <select
                  id="pep"
                  name="pep"
                  value={formData.pep}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Is the person a PEP?</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
                <label htmlFor="shareholding">% Shareholding*:</label>
                <input
                  type="number"
                  id="shareholding"
                  name="shareholding"
                  placeholder="Enter % Shareholding (e.g., -10)"
                  value={formData.shareholding}
                  onChange={(e) => {
                    const value = Number(e.target.value); // Allow negative values
                    setFormData({ ...formData, shareholding: value });
                  }}
                  required
                  style={{
                    width: "100%",
                    padding: "8px",
                    margin: "5px 0",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }} // Basic styling
                />
                <div style={{ display: "flex", gap: "20px" }}>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                    }}
                  >
                    <label htmlFor="isCEOManager">
                      Is CEO/Manager Director?
                    </label>
                    <input
                      type="checkbox"
                      id="isCEOManager"
                      name="isCEOManager"
                      checked={formData.isCEOManager}
                      onChange={handleCheckboxInputChange}
                      style={{ marginTop: "8px" }} // Optional spacing
                    />
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                    }}
                  >
                    <label htmlFor="isRepresentative">Is Representative?</label>
                    <input
                      type="checkbox"
                      id="isRepresentative"
                      name="isRepresentative"
                      checked={formData.isRepresentative}
                      onChange={handleCheckboxInputChange}
                      style={{ marginTop: "8px" }} // Optional spacing
                    />
                  </div>
                </div>

                <label htmlFor="dualNationality">Dual Nationality*:</label>
                <select
                  id="dualNationality"
                  name="dualNationality"
                  value={formData.dualNationality}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: "100%",
                    padding: "8px",
                    margin: "5px 0",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }} // Basic styling
                >
                  <option value="">Select a Country</option>
                  <option value="264">AFGHANISTAN</option>
                  <option value="525">ALAND ISLANDS</option>
                  {/* Add more countries as needed */}
                </select>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    marginBottom: "20px",
                  }}
                >
                  {/* ID Type Dropdown */}
                  <div style={{ flex: "1 1 25%", marginRight: "10px" }}>
                    <label htmlFor="idType">ID Type*:</label>
                    <select
                      id="idType"
                      name="idType"
                      value={formData.idType}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: "100%",
                        padding: "8px",
                        border: "1px solid #ccc",
                        borderRadius: "4px",
                      }}
                    >
                      <option value="">Select ID Type</option>
                      <option value="4">Emirates ID</option>
                      <option value="5">Passport</option>
                      {/* Add more ID types as needed */}
                    </select>
                  </div>

                  {/* Number Input Field */}
                  <div style={{ flex: "1 1 25%", marginRight: "10px" }}>
                    <label htmlFor="idNumber">ID Number*:</label>
                    <input
                      type="text"
                      id="idNumber"
                      name="idNumber"
                      placeholder="Enter ID Number"
                      value={formData.idNumber}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: "100%",
                        padding: "8px",
                        border: "1px solid #ccc",
                        borderRadius: "4px",
                      }}
                    />
                  </div>

                  {/* ID Expiry Datepicker */}
                  <div style={{ flex: "1 1 25%", marginRight: "10px" }}>
                    <label htmlFor="idExpiryDate">ID Expiry*:</label>
                    <input
                      type="date"
                      id="idExpiryDate"
                      name="idExpiryDate"
                      value={formData.idExpiryDate}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: "100%",
                        padding: "8px",
                        border: "1px solid #ccc",
                        borderRadius: "4px",
                      }}
                    />
                  </div>

                  {/* ID Place of Issue Dropdown */}
                  <div style={{ flex: "1 1 25%" }}>
                    <label htmlFor="idPlaceOfIssue">ID Place of Issue*:</label>
                    <select
                      id="idPlaceOfIssue"
                      name="idPlaceOfIssue"
                      value={formData.idPlaceOfIssue}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: "100%",
                        padding: "8px",
                        border: "1px solid #ccc",
                        borderRadius: "4px",
                      }}
                    >
                      <option value="">Select Place of Issue</option>
                      <option value="usa">United States</option>
                      <option value="canada">Canada</option>
                      <option value="uae">United Arab Emirates</option>
                      <option value="pakistan">Pakistan</option>
                      <option value="india">India</option>
                      {/* Add more places as needed */}
                    </select>
                  </div>
                </div>
                <button
                  type="button"
                  className="save-customer-btn"
                  onClick={saveCustomer}
                >
                  Save
                </button>
              </>
            )}{" "}
            {/* //////////BANK DETAILS//// */}
            <h3
              className={`section-heading ${
                isBankDetCollapsed ? "collapsed" : ""
              }`}
              onClick={() => toggleSection("bankdetails")}
            >
              BANK DETAILS
              <span className="arrow">{isBankDetCollapsed ? "▼" : "▲"}</span>
            </h3>
            {!isBankDetCollapsed && (
              <>
                <label htmlFor="bankName">Bank Name*:</label>
                <input
                  type="text"
                  id="bankName"
                  name="bankName"
                  placeholder="Enter Bank Name"
                  value={formData.bankName} // Update this based on your response or formData
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="alias">Alias*:</label>
                <input
                  type="text"
                  id="alias"
                  name="alias"
                  placeholder="Enter Alias"
                  value={formData.alias} // Update this based on your response or formData
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="accountType">Account Type*:</label>
                <select
                  id="accountType"
                  name="accountType"
                  value={formData.accountType} // Update this based on your state
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Account Type</option>
                  <option value="call">Call</option>
                  <option value="fixed">Fixed</option>
                  <option value="current">Current</option>
                </select>

                <label htmlFor="currency">Currency*:</label>
                <select
                  id="currency"
                  name="currency"
                  value={formData.currency} // Update this based on your state
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Currency</option>
                  <option value="usd">United States Dollar (USD)</option>
                  <option value="eur">Euro (EUR)</option>
                  <option value="gbp">British Pound (GBP)</option>
                  <option value="aed">United Arab Emirates Dirham (AED)</option>
                  <option value="inr">Indian Rupee (INR)</option>
                  <option value="aud">Australian Dollar (AUD)</option>
                  <option value="cad">Canadian Dollar (CAD)</option>
                  <option value="jpy">Japanese Yen (JPY)</option>
                  <option value="cny">Chinese Yuan (CNY)</option>
                  <option value="sgd">Singapore Dollar (SGD)</option>
                </select>
                <label htmlFor="accountNumber">Account Number*:</label>
                <input
                  type="text"
                  id="accountNumber"
                  name="accountNumber"
                  placeholder="Enter Account Number"
                  value={formData.accountNumber} // Update this based on your state
                  onChange={handleInputChange}
                  required
                />

                <label htmlFor="iban">IBAN*:</label>
                <input
                  type="text"
                  id="iban"
                  name="iban"
                  placeholder="Enter IBAN"
                  value={formData.iban} // Update this based on your state
                  onChange={handleInputChange}
                  required
                />

                <label htmlFor="swift">SWIFT/BIC*:</label>
                <input
                  type="text"
                  id="swift"
                  name="swift"
                  placeholder="Enter SWIFT/BIC"
                  value={formData.swift} // Update this based on your state
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="modeOfSignatory">Mode of Signatory*:</label>
                <select
                  id="modeOfSignatory"
                  name="modeOfSignatory"
                  value={formData.modeOfSignatory} // Update this based on your state
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Mode of Signatory</option>
                  <option value="manual">Manual</option>
                  <option value="electronic">Electronic</option>
                </select>

                <label htmlFor="internetBanking">Internet Banking*:</label>
                <select
                  id="internetBanking"
                  name="internetBanking"
                  value={formData.internetBanking} // Update this based on your state
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Internet Banking Option</option>
                  <option value="enabled">Enabled</option>
                  <option value="disabled">Disabled</option>
                </select>

                <label htmlFor="bankSignature">Bank Signature*:</label>
                <select
                  id="bankSignature"
                  name="bankSignature"
                  value={formData.bankSignature} // Update this based on your state
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Bank Signature Option</option>
                  <option value="onFile">On File</option>
                  <option value="notOnFile">Not On File</option>
                </select>
                <button
                  type="button"
                  className="save-customer-btn"
                  onClick={saveCustomer}
                >
                  Save Bank
                </button>
              </>
            )}{" "}
            {/* //////////UBO DETAILS//// */}
            <h3
              className={`section-heading ${
                isUBODetCollapsed ? "collapsed" : ""
              }`}
              onClick={() => toggleSection("ubodetails")}
            >
              UBO DETAILS
              <span className="arrow">{isUBODetCollapsed ? "▼" : "▲"}</span>
            </h3>
            {!isUBODetCollapsed && (
              <>
                <label htmlFor="fullname">Full Name*:</label>
                <input
                  type="text"
                  id="fullname"
                  name="fullname"
                  placeholder="Enter Full Name"
                  value={formData.fullname}
                  onChange={handleInputChange}
                  required
                />

                <label htmlFor="alias">Alias</label>
                <input
                  type="text"
                  id="alias"
                  name="alias"
                  placeholder="Enter Alias"
                  value={formData.alias}
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="countryOfResidence">
                  Country of Residence*:
                </label>
                <select
                  id="countryOfResidence"
                  name="countryOfResidence"
                  value={formData.countryOfResidence}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Country</option>
                  <option value="usa">United States</option>
                  <option value="canada">Canada</option>
                  <option value="uk">United Kingdom</option>
                  <option value="uae">United Arab Emirates</option>
                  <option value="pakistan">Pakistan</option>
                  <option value="india">India</option>
                  <option value="australia">Australia</option>
                  <option value="germany">Germany</option>
                  <option value="france">France</option>
                  <option value="china">China</option>
                  <option value="japan">Japan</option>
                </select>
                <label htmlFor="nationality">Nationality*:</label>
                <select
                  id="nationality"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Nationality</option>
                  <option value="usa">American</option>
                  <option value="canadian">Canadian</option>
                  <option value="british">British</option>
                  <option value="emirati">Emirati</option>
                  <option value="pakistani">Pakistani</option>
                  <option value="indian">Indian</option>
                  <option value="australian">Australian</option>
                  <option value="german">German</option>
                  <option value="french">French</option>
                  <option value="chinese">Chinese</option>
                  <option value="japanese">Japanese</option>
                </select>

                <label htmlFor="dateOfBirth">Date of Birth</label>
                <input
                  type="date"
                  id="dateOfBirth"
                  name="dateOfBirth"
                  value={
                    response.DateOfBirth.content
                      ? formatDate(response.DateOfBirth.content)
                      : formData.dateOfBirth
                  }
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="customerPhone">Phone*:</label>
                <input
                  type="tel"
                  id="customerPhone"
                  name="customerPhone"
                  placeholder="Enter Phone Number"
                  value={phoneNumber}
                  disabled
                  required
                />
                <label htmlFor="placeOfBirth">Place of Birth*:</label>
                <select
                  id="placeOfBirth"
                  name="placeOfBirth"
                  value={formData.placeOfBirth}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Place of Birth</option>
                  <option value="lahore">Lahore</option>
                  <option value="karachi">Karachi</option>
                  <option value="islamabad">Islamabad</option>
                  <option value="abuDhabi">Abu Dhabi</option>
                  <option value="dubai">Dubai</option>
                  <option value="newYork">New York</option>
                  <option value="losAngeles">Los Angeles</option>
                  <option value="london">London</option>
                  <option value="paris">Paris</option>
                  <option value="beijing">Beijing</option>
                  <option value="tokyo">Tokyo</option>
                </select>

                <label htmlFor="customerEmail">Email*:</label>
                <input
                  type="email"
                  id="customerEmail"
                  name="customerEmail"
                  placeholder="Enter Email"
                  value={CSEmail}
                  disabled
                  required
                />
                <label htmlFor="address">Address*</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  placeholder="Enter Address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="city">City*:</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  placeholder="Enter City"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="occupation">Occupation*:</label>
                <select
                  id="occupation"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Occupation</option>
                  <option value="teacher">Teacher</option>
                  <option value="engineer">Engineer</option>
                  <option value="doctor">Doctor</option>
                  <option value="businessOwner">Business Owner</option>
                  <option value="lawyer">Lawyer</option>
                  <option value="artist">Artist</option>
                  <option value="accountant">Accountant</option>
                  <option value="consultant">Consultant</option>
                  <option value="nurse">Nurse</option>
                  <option value="developer">Developer</option>
                  <option value="manager">Manager</option>
                </select>

                <label htmlFor="pep">Politically Exposed Person (PEP)*:</label>
                <select
                  id="pep"
                  name="pep"
                  value={formData.pep}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Is the person a PEP?</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
                <label htmlFor="shareholding">% Shareholding*:</label>
                <input
                  type="number"
                  id="shareholding"
                  name="shareholding"
                  placeholder="Enter % Shareholding (e.g., -10)"
                  value={formData.shareholding}
                  onChange={(e) => {
                    const value = Number(e.target.value); // Allow negative values
                    setFormData({ ...formData, shareholding: value });
                  }}
                  required
                  style={{
                    width: "100%",
                    padding: "8px",
                    margin: "5px 0",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }} // Basic styling
                />
                <div style={{ display: "flex", gap: "20px" }}>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                    }}
                  >
                    <label htmlFor="isCEOManager">
                      Is CEO/Manager Director?
                    </label>
                    <input
                      type="checkbox"
                      id="isCEOManager"
                      name="isCEOManager"
                      checked={formData.isCEOManager}
                      onChange={handleCheckboxInputChange}
                      style={{ marginTop: "8px" }} // Optional spacing
                    />
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                    }}
                  >
                    <label htmlFor="isRepresentative">Is Representative?</label>
                    <input
                      type="checkbox"
                      id="isRepresentative"
                      name="isRepresentative"
                      checked={formData.isRepresentative}
                      onChange={handleCheckboxInputChange}
                      style={{ marginTop: "8px" }} // Optional spacing
                    />
                  </div>
                </div>

                <label htmlFor="dualNationality">Dual Nationality*:</label>
                <select
                  id="dualNationality"
                  name="dualNationality"
                  value={formData.dualNationality}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: "100%",
                    padding: "8px",
                    margin: "5px 0",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }} // Basic styling
                >
                  <option value="">Select a Country</option>

                  <option value="264">AFGHANISTAN</option>
                  <option value="525">ALAND ISLANDS</option>
                  {/* Add more countries as needed */}
                </select>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    marginBottom: "20px",
                  }}
                >
                  {/* ID Type Dropdown */}
                  <div style={{ flex: "1 1 25%", marginRight: "10px" }}>
                    <label htmlFor="idType">ID Type*:</label>
                    <select
                      id="idType"
                      name="idType"
                      value={formData.idType}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: "100%",
                        padding: "8px",
                        border: "1px solid #ccc",
                        borderRadius: "4px",
                      }}
                    >
                      <option value="">Select ID Type</option>
                      <option value="4">Emirates ID</option>
                      <option value="5">Passport</option>
                      {/* Add more ID types as needed */}
                    </select>
                  </div>

                  {/* Number Input Field */}
                  <div style={{ flex: "1 1 25%", marginRight: "10px" }}>
                    <label htmlFor="idNumber">ID Number*:</label>
                    <input
                      type="text"
                      id="idNumber"
                      name="idNumber"
                      placeholder="Enter ID Number"
                      value={formData.idNumber}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: "100%",
                        padding: "8px",
                        border: "1px solid #ccc",
                        borderRadius: "4px",
                      }}
                    />
                  </div>

                  {/* ID Expiry Datepicker */}
                  <div style={{ flex: "1 1 25%", marginRight: "10px" }}>
                    <label htmlFor="idExpiryDate">ID Expiry*:</label>
                    <input
                      type="date"
                      id="idExpiryDate"
                      name="idExpiryDate"
                      value={formData.idExpiryDate}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: "100%",
                        padding: "8px",
                        border: "1px solid #ccc",
                        borderRadius: "4px",
                      }}
                    />
                  </div>

                  {/* ID Place of Issue Dropdown */}
                  <div style={{ flex: "1 1 25%" }}>
                    <label htmlFor="idPlaceOfIssue">ID Place of Issue*:</label>
                    <select
                      id="idPlaceOfIssue"
                      name="idPlaceOfIssue"
                      value={formData.idPlaceOfIssue}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: "100%",
                        padding: "8px",
                        border: "1px solid #ccc",
                        borderRadius: "4px",
                      }}
                    >
                      <option value="">Select Place of Issue</option>
                      <option value="usa">United States</option>
                      <option value="canada">Canada</option>
                      <option value="uae">United Arab Emirates</option>
                      <option value="pakistan">Pakistan</option>
                      <option value="india">India</option>
                      {/* Add more places as needed */}
                    </select>
                  </div>
                </div>
                <button
                  type="button"
                  className="save-customer-btn"
                  onClick={saveCustomer}
                >
                  Save UBO
                </button>
              </>
            )}{" "}
          </div>
        )}

        {/* {step === 5 && (
          <div className="step">
            <h3>Upload Files</h3>
            <label htmlFor="files">Choose File*:</label>
            <input
              type="file"
              id="files"
              name="files"
              onChange={handleInputChange}
              required
            />
          </div>
        )} */}
      </div>
      <div className="button-container">
        {step > 1 && step < 5 && (
          <button className="prev-button" onClick={handlePreviousStep}>
            Previous
          </button>
        )}

        {step < 5 ? (
          <button className="next-button" onClick={handleNextStep}>
            Next
          </button>
        ) : (
          <button className="complete-button" onClick={handleComplete}>
            Complete
          </button>
        )}
      </div>
      <Toaster position="top-center" /> {/* Toast position */}
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    userDetail: state.USER_DETAIL,
  };
};

export default connect(mapStateToProps)(PersonalInformation);
