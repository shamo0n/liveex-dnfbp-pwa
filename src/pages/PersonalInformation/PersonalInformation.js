import React, { useContext, useEffect, useRef, useState } from "react";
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
import {
  Route,
  Redirect,
  useNavigate,
  useLocation,
  Navigate,
} from "react-router-dom";
import {
  GET_LOV_DATA_TABLESAPI,
  SAVE_BankAPI,
  SAVE_CUSTOMER_INDIVIDUALAPI,
  SAVE_CUSTOMER_INDIVIDUAL_IIAPI,
  SAVE_CUSTOMER_LEGALAPI,
  SAVE_DIRECTOR_INDAPI,
  SAVE_DOCUMENT_E_KYCAPI,
  SAVE_DOCUMENTAPI,
  SAVE_SHAREHOLDER_INDAPI,
  SAVE_SHAREHOLDER_TRUSTAPI,
  SAVE_SHAREHOLDERAPI,
  SAVE_CUSTOMER_LEGAL_IIAPI,
  SAVE_CUSTOMER_DOCUMENT_IIAPI,
} from "../../stores/apicalls";
import { connect } from "react-redux";
import { dateFor, dateFormat } from "../../utils/util";
import axios from "axios";
import LoadingSpinner from "../../components/LoadingSpinner";
import { GET_LOV_DATA_TABLES } from "../../stores/Helpers/ApiHelper";
import { colors } from "../../stores/Helpers/UserHelper";
import { AuthContext, useAuth } from "../../Contexts/AuthContext";
import Step1 from "../../components/Steps/Step1";
import Step2 from "../../components/Steps/Step2";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
const PersonalInformation = (userDetail) => {
  const location = useLocation(); // Get the location object

  const [step, setStep] = useState(1);
  const { CSEmail, phoneNumber, OTP } = location.state || {};
  // console.log("OTP", OTP, phoneNumber, CSEmail);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [selectedIDFrontImageBase64, setSelectedIDFrontImageBase64] =
    useState("");
  const [selectedIDBackImageBase64, setSelectedIDBackImageBase64] =
    useState("");
  const [selectedIDFrontImage, setSelectedIDFrontImage] = useState(null);
  const [selectedPDFFile, setSelectedPDFFile] = useState(null);

  const [selectedIDFrontCroppedImage, setSelectedIDFrontCroppedImage] =
    useState(null);
  const [selectedIDFrontImageURL, setSelectedIDFrontImageURL] = useState("");
  const [selectedIDFrontCroppedURL, setSelectedIDFrontCroppedURL] =
    useState("");
  const [errors, setErrors] = useState({});
  const {
    isLoggedIn,
    companyDetails,
    csCoreSysID,

    setAuthUser,
    setIsLoggedIn,
    setCsCoreSysID,
    setCompanyDetails,
  } = useAuth();
  const { authUser } = useContext(AuthContext); // Use Context

  const [failedAttempts, setFailedAttempts] = useState(0);
  const [confidence, setConfidence] = useState([]);
  const [faceApiResp, setFaceApiResp] = useState([]);
  const [selectedIDBackImage, setSelectedIDBackImage] = useState(null);
  const [idBackFilePath, setIDBACKFilePath] = useState("");
  const [idBacknDocId, setIDBACKNDocId] = useState(0);
  const [filePath, setFilePath] = useState("");
  const [nDocId, setNDocId] = useState(0);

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
    // companyLogo: "",
    customerType: "natural",
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    idType: 0,
    idNumber: "",

    // firstName: "",
    // lastName: "",
    // dateOfBirth: "",
    profession: "",
    // nationality: "",
    dualnationality: "",
    address: "",
    countryOfBirth: "",
    occupation: "",
    sourceOfWealth: "",
    pep: "NO",
    city: "",
    alias: "",
    // issueDate: "",
    // expiryDate: "",
    sourceOfFunds: "",
    residencyStatus: "1",
    legalName: "",
    businessActivity: "",
    incorporationDate: "",
    countryIncorporation: "",
    licenseType: "",
    licenseNumber: "",
    registeredOfficeAddress: "",
    sourceOfFundsCountry: "",
    managementCompany: "",
    countriesOfOperation: "",
    jurisdiction: 0,
    trn: "",
    licenseCategory: 0,
    licensingAuthorityDetails: "",
    addressExpiryDate: "",
    ////
    fullname: "",
    trustname: "",
    legalname: "",
    sharetype: 0,
    idPlaceOfIssue: "",
    idExpiryDate: "",
    shtrustregistered: "YES",
    shtrusttypeid: 0,
    shjurisdictionoflaw: "",
    shtrustregisteredaddress: "",
    trustpercentage: "",
    shnameoftrustee: "",
    shtrusteetype: 0,
    sharerescountry: "",
    sharenationality: "",
    sharedateofbirth: "",
    sharenaturalphonenumber: "",
    sharephonenumber: "",
    sharelegalphonenumber: "",
    shareotherdetails: "",
    sharesourceoffunds: 0,
    sharesourceofwealth: 0,
    shareoccupation: 0,
    sharenaturalpercentage: "",
    sharepep: "",
    shareemail: "",
    shareaddress: "",
    shareplaceofbirth: "",
    sharedateofincorp: "",
    sharecountrincorporation: "",
    sharelicensetype: 0,
    sharissuedate: "",
    shareexpirydate: "",
    sharemail: "",
    shareregisteredofficeaddress: "",
    sharelegalpercentage: "",
    sharedualnationality: "",
    shType: 0,
    Number: "",
    sharelicensenumber: "",
    sharebusinessactivity: "",
    shareoperationcountry: "",
    sharecountrysourceoffunds: "",
    sharedexpectedincome: "",
    ////

    ///Director///
    drfirstname: "",
    drlastname: "",
    drcountryofresidence: "",
    drnationality: "",
    drdateofbirth: "",
    drphone: "",
    drplaceofbirth: "",
    dremail: "",
    draddress: "",
    drcity: "",
    droccupation: 0,
    drpep: "",
    drisdirector: "",
    drisrepresent: "",
    drdualnationality: "",
    dridtype: 0,
    dridnumber: "",
    dridexpirydate: "",
    dridplaceofissue: "",
    /////end////
    ///bank///
    bankname: "",
    bankacctype: "",
    bankcurrency: "",
    bankaccnumber: "",
    bankiban: "",
    bankswift: "",
    bankmodesignatory: 0,
    bankinernetbanking: "",
    banksignatories: 0,
    /////end////
    ///UBO///
    ubofullname: "",
    ubocountryOfResidence: "",
    ubonationality: "",
    ubodateOfBirth: "",
    ubocustomerPhone: "",
    uboplaceOfBirth: "",
    ubocustomerEmail: "",
    uboaddress: "",
    ubosourceOfFunds: 0,
    ubosourceofwealth: 0,
    uboexpectedincome: "",
    ubooccupation: 0,
    ubopep: "",
    uboshareholding: "",
    uboisCEOManager: "",
    uboisRepresentative: "",
    ubodualNationality: "",
    ubopercentage: "",
    uboidType: 0,
    uboidNumber: "",
    uboidExpiryDate: "",
    uboidPlaceOfIssue: "",
    /////end////
    isDualNationality: false,
    files: null,
    idFront: null,
    idBack: null,
    selfie: null,
  });

  const [entityType, setEntityType] = useState([]);
  const [identifierType, setIdentifierType] = useState([]);
  const [countryList, setCountryList] = useState([]);
  const [occupationList, setOccupationList] = useState([]);
  const [pepList, setPepList] = useState([]);
  const [sourceOfFundList, setSourceOfFundList] = useState([]);
  const [professionList, setProfessionList] = useState([]);
  const [businessActivityList, setBusinessActivityList] = useState([]);
  const [licenseCategoryList, setLicenseCategoryList] = useState([]);
  const [jurisdictionList, setJurisdictionList] = useState([]);
  const [shareholderTypeList, setShareholderTypeList] = useState([]);
  const [statusOfAccountList, setStatusOfAccountList] = useState([]);
  const [trChannelList, setTrChannelList] = useState([]);
  const [trPaymentModeList, setTrPaymentModeList] = useState([]);
  const [trPurposeList, setTrPurposeList] = useState([]);
  const [trProductList, setTrProductList] = useState([]);
  const [trItemTypeList, setTrItemTypeList] = useState([]);
  const [trCurrencyList, setTrCurrencyList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [sourceOfWealthList, setSourceOfWealthList] = useState([]);
  const [trustTypeList, setTrustTypeList] = useState([]);
  const [transactionTypeList, setTransactionTypeList] = useState([]);
  const [residencystatusList, setResidencystatusList] = useState([]);
  const [modeOfSignatoryList, setModeOfSignatoryList] = useState([]);
  const [bankSignatoryList, setBankSignatoryList] = useState([]);
  const [trIdentifiertypeINDList, setTrIdentifiertypeINDList] = useState([]);
  const [ind_For_RepList, setInd_For_RepList] = useState([]);
  const [statusCodeList, setStatusCodeList] = useState([]);
  const [shouldRedirect, setShouldRedirect] = useState(false);
  const { isIdAvailable } = location.state || {};
  // console.log(
  //   "PERSONALINFORMATIONPAGE@@@@@PROPS",
  //   "isIdAvailable",
  //   isIdAvailable
  // );
  // useEffect(() => {
  //   // This effect will only run once when the component mounts
  //   const newCSCoreSysID = generateCSCoreSysID();
  //   setCsCoreSysID(newCSCoreSysID); // Set the generated ID in state
  //   console.log("Generated CS_CORE_SYS_ID:", newCSCoreSysID);
  // }, []); // Empty dependency array to run only on mount

  useEffect(() => {
    console.log("@authUser", authUser);

    if (!isIdAvailable) {
      setShouldRedirect(true); // Trigger redirection if ID is not available
    }

    fetchData();

    if (step === 2) {
      resetImageStates(); // Call the reset function when navigating back to step 2
    }

    if (response) {
      console.log("@LOGS>>>>>>>>response<<<<<<<<<<<<", response);
      console.log("@LOGS>>>>>>>><<<<<<<<<<<<", response.LastName?.content);
      console.log("@LOGS>>>>>>>><<<<<<<<<<<<", response.DateOfBirth?.content);
      console.log("@LOGS>>>>>>>><<<<<<<<<<<<", response.Nationality?.content);
      console.log("@LOGS>>>>>>>><<<<<<<<<<<<", response.DateOfIssue?.content);
      console.log(
        "@LOGS>>>>>>>><<<<<<<<<<<<",
        response.DateOfExpiration?.content
      );
      console.log(
        "@LOGS>>>>>>>><<<<<<<<<<<<",
        response.DocumentNumber?.content
      );
      console.log(
        "@LOGS>>>>>>>><<<<<<<<<<<<",
        response.DocumentNumber?.content
      );

      setFormData((prevFormData) => ({
        ...prevFormData,
        firstName: response.LastName?.content || "",
        lastName: response.FirstName?.content || "",
        dateOfBirth: response?.DateOfBirth?.content,
        nationality: response?.Nationality?.content || "",
        issueDate: response?.DateOfIssue?.content || "",
        expiryDate: response?.DateOfExpiration?.content || "",
        licenseNumber: response?.DocumentNumber?.content || "",
        idNumber: response?.DocumentNumber?.content || "",
        // Add other response-based fields as needed
      }));
    }
  }, [step, isIdAvailable, response]);

  if (shouldRedirect) {
    return <Navigate to="/error" />; // Redirect to error page if ID is not available
  }

  const fetchData = async () => {
    try {
      const appointmentList = await GET_LOV_DATA_TABLES();
      console.log("appointmentList", appointmentList);

      // Filter and set the data into respective state variables
      appointmentList.forEach((list) => {
        if (list.listName === "DTTB_EntityType") {
          setEntityType(list.items);
        } else if (list.listName === "DTTB_Identifier_type") {
          setIdentifierType(list.items);
        } else if (list.listName === "DTTB_Country") {
          setCountryList(list.items);
        } else if (list.listName === "DTTB_Occupation") {
          setOccupationList(list.items);
        } else if (list.listName === "DTTB_pep") {
          setPepList(list.items);
        } else if (list.listName === "DTTB_SourceofFund") {
          setSourceOfFundList(list.items);
        } else if (list.listName === "DTTB_Profession") {
          setProfessionList(list.items);
        } else if (list.listName === "DTTB_Business_activity") {
          setBusinessActivityList(list.items);
        } else if (list.listName === "DTTB_License_Category") {
          setLicenseCategoryList(list.items);
        } else if (list.listName === "DTTB_Jurisdiction") {
          setJurisdictionList(list.items);
        } else if (list.listName === "DTTB_SH_type") {
          setShareholderTypeList(list.items);
        } else if (list.listName === "DTTB_StatusOfAcc") {
          setStatusOfAccountList(list.items);
        } else if (list.listName === "DTTB_TR_Channel") {
          setTrChannelList(list.items);
        } else if (list.listName === "DTTB_TR_Payment_Mode") {
          setTrPaymentModeList(list.items);
        } else if (list.listName === "DTTB_TR_Purpose") {
          setTrPurposeList(list.items);
        } else if (list.listName === "DTTB_TR_Product") {
          setTrProductList(list.items);
        } else if (list.listName === "DTTB_TR_Item_Type") {
          setTrItemTypeList(list.items);
        } else if (list.listName === "DTTB_TR_Currency") {
          setTrCurrencyList(list.items);
        } else if (list.listName === "DTTB_State") {
          setStateList(list.items);
        } else if (list.listName === "DTTB_SourceOfWealth") {
          setSourceOfWealthList(list.items);
        } else if (list.listName === "DTTB_TrustType") {
          setTrustTypeList(list.items);
        } else if (list.listName === "DTTB_TransactionType") {
          setTransactionTypeList(list.items);
        } else if (list.listName === "DTTB_residency_status") {
          setResidencystatusList(list.items);
        } else if (list.listName === "DTTB_ModeOfSignatory") {
          setModeOfSignatoryList(list.items);
        } else if (list.listName === "DTTB_BankSignatory") {
          setBankSignatoryList(list.items);
        } else if (list.listName === "DTTB_Identifier_type_IND") {
          setTrIdentifiertypeINDList(list.items);
        } else if (list.listName === "DTTB_Ind_For_Rep") {
          setInd_For_RepList(list.items);
        } else if (list.listName === "DTTB_Status_Code") {
          setStatusCodeList(list.items);
        }
        // ... add more conditions for other listNames
      });
    } catch (error) {
      console.error("Error loading appointment list:", error);
    }
  };

  ///////////////////**********////////////////
  ////////////////////*IDENTIFICATION IMAGES FUNC*\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
  const endpoint =
    "https://azureaiapi.cognitiveservices.azure.com/documentintelligence/documentModels/prebuilt-idDocument:analyze?api-version=2024-07-31-preview";
  const apiVersion = "2024-07-31-preview";
  const subscriptionKey = "03bed06868f944b6a556c6a249a87706";

  const handleUploadFileChange = async (event) => {
    setLoading(true);
    const file = event.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = async () => {
        try {
          const dataUrl = reader.result;
          const { base64Data } = extractImageMIMETypeAndBase64(dataUrl);

          setSelectedIDFrontImageBase64(dataUrl);
          setSelectedIDFrontImage(dataUrl);
          setSelectedIDFrontImageURL(file);
          setCurrentImageType("front");
          handleFileChange(event, "front");

          if (Number(formData.idType) === 5) {
            await handleUploadPassport(base64Data);
          } else {
            await handleUpload(base64Data);
          }
        } catch (error) {
          console.error("Error during file processing:", error);
          toast.error("There was an error uploading the image.");
        } finally {
          setLoading(false);
        }
      };

      reader.readAsDataURL(file);
    } else {
      setLoading(false);
      console.error("No file selected");
      toast.error("No file selected.");
    }
  };
  /////SHJ FORMAT OCR
  const handleUploadPDFIMGFileChange = async (event) => {
    setLoading(true);
    const file = event.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = async () => {
        try {
          const dataUrl = reader.result;
          const { base64Data } = extractImageMIMETypeAndBase64(dataUrl);

          setSelectedIDFrontImageBase64(dataUrl);
          setSelectedIDFrontImage(dataUrl);
          setSelectedIDFrontImageURL(file);
          setCurrentImageType("front");
          handleFileChange(event, "front");

          if (Number(formData.idType) === 5) {
            await handleUploadPassport(base64Data);
          } else {
            await handleUploadPdf(base64Data);
          }
        } catch (error) {
          setLoading(false);
          console.error("Error during file processing:", error);
          toast.error("There was an error uploading the image.");
        } finally {
          // setLoading(false);
        }
      };

      reader.readAsDataURL(file);
    } else {
      setLoading(false);
      console.error("No file selected");
      toast.error("No file selected.");
    }
  };
  //////
  const handleUploadPDFFileChange = async (event) => {
    setLoading(true);
    const file = event.target.files[0];

    if (!file) {
      setLoading(false);
      toast.error("No file selected.");
      return;
    }

    if (file.type !== "application/pdf") {
      setLoading(false);
      toast.error("Please upload a valid PDF file.");
      return;
    }

    try {
      const reader = new FileReader();

      reader.onloadend = async () => {
        const dataUrl = reader.result;
        const { base64Data, mimeType } = extractMIMETypeAndBase64(dataUrl);

        console.log("MIME Type:", mimeType); // Debugging
        console.log("Base64 Data:", base64Data.substring(0, 100) + "..."); // Debugging (show only first 100 chars)

        if (mimeType === "application/pdf") {
          setSelectedPDFFile(dataUrl); // Store PDF preview
          setCurrentImageType("front");
          handleFileChange(event, "front");

          // Call API function for PDF upload
          await handleUploadPdf(base64Data);
        }
      };

      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Error processing file:", error);
      toast.error("There was an error uploading the PDF.");
    } finally {
      setLoading(false);
    }
  };

  ////

  const handleUploadPassport = (base64String) => {
    setSelectedIDFrontImageBase64(base64String);

    if (!base64String) {
      // alert("Please select a file");
      return;
    }

    // For back ID image, no OCR call is needed
    // console.log("Back ID image uploaded successfully.");
    // You can further process or upload the base64 string here if needed
  };
  // Function to handle the file upload and API request (Azure OCR API)
  const handleUpload = async (base64String) => {
    setSelectedIDFrontImageBase64(base64String);
    if (!base64String) {
      // alert("Please select a file");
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
        // console.log("Operation location:", operationLocation);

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
    setLoading(true);
    const pollInterval = 3000; // Poll every 3 seconds

    const poll = async () => {
      setLoading(true);
      try {
        const pollResult = await axios({
          method: "GET",
          url: operationLocation, // Polling endpoint (operation-location from previous response)
          headers: {
            "Ocp-Apim-Subscription-Key": subscriptionKey,
          },
        });

        console.log("Poll result status:", pollResult.data?.status);
        console.log(
          "Poll result analyzeResult:",
          pollResult.data?.analyzeResult
        );
        console.log(
          "Poll result documents:",
          pollResult.data?.analyzeResult?.documents
        );

        // Check if the result is complete
        if (pollResult.data.status === "succeeded") {
          setLoading(false);

          // Safely access analyzeResult and fields with defaults to avoid undefined
          const fields =
            pollResult.data?.analyzeResult?.documents?.[0]?.fields || {};
          console.log("fields", fields);

          setResponse(fields); // Store final result
        } else if (pollResult.data.status === "failed") {
          setLoading(false);

          // console.error("OCR processing failed.");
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

  ////////Legal pdf/img
  /////SHJ FORMAT OCR READER
  // Function to handle the file upload and API request (Azure OCR API)
  const handleUploadPdf = async (base64String) => {
    setLoading(true);
    setSelectedIDFrontImageBase64(base64String);
    if (!base64String) {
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
      if (result.status === 202) {
        setLoading(true);
        const operationLocation = result.headers["operation-location"];
        console.log("@formData.uaeState", formData.uaeState);

        switch (formData.uaeState) {
          case "AB":
            await pollPDFABUDForResult(operationLocation);
            break;
          case "DU":
            await pollPDFDXBForResult(operationLocation);
            break;
          case "SH":
            await pollPDFForResult(operationLocation);
            break;
          case "AJ":
            await pollPDFAJMANForResult(operationLocation);
            break;
          case "FU":
            await pollPDFFUJForResult(operationLocation);
            break;
          case "RA":
            await pollPDFRAKForResult(operationLocation);
            break;
          case "UM":
            await pollPDFUAQForResult(operationLocation);
            break;
          default:
            console.error("Invalid UAE state selected:", formData.uaeState);
        }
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
  const pollPDFForResult = async (operationLocation) => {
    const pollInterval = 3000; // Poll every 3 seconds

    const poll = async () => {
      setLoading(true);
      try {
        const pollResult = await axios({
          method: "GET",
          url: operationLocation, // Polling endpoint (operation-location from previous response)
          headers: {
            "Ocp-Apim-Subscription-Key": subscriptionKey,
          },
        });

        const { status, analyzeResult } = pollResult.data;
        // console.log("Poll result status:", status);
        // console.log("analyzeResult", analyzeResult);

        // Log pages content if available
        if (analyzeResult?.pages) {
          analyzeResult.pages.forEach((page, index) => {
            // console.log(`Page ${index + 1} lines:`, page.lines);
          });
        }

        // Check if the result is complete
        if (status === "succeeded") {
          setLoading(false);

          const lines = analyzeResult?.pages?.[0]?.lines || [];
          // console.log("Extracted lines:", lines);

          // Organize and set the response in a structured format
          const organizedData = organizeData(lines); // Assuming organizeData function
          // console.log("Organized Data:", organizedData); // Log final organized data
          // setResponse(organizedData); // Store the final organized result
        } else if (status === "failed") {
          setLoading(false);
          console.error("OCR processing failed.");
        } else {
          // Still processing, keep polling
          setTimeout(poll, pollInterval);
        }
      } catch (error) {
        setLoading(false); // Stop loading in case of error
        console.error("Error during polling:", error);
      }
    };

    // Start polling immediately
    poll();
  };

  // Helper function to organize data
  const organizeData = (lines) => {
    const organizedData = {
      licenseDetails: {},
      tradeInfo: {},
      legalStatus: {},
      investors: [],
      activities: "",
      contactInfo: {},
    };

    lines.forEach((line, index) => {
      const content = line.content;
      // console.log("Processing line:", content); // Log each line being processed

      if (content.includes("License Details")) {
        organizedData.licenseDetails.licenseNumber = lines[index + 2]?.content;
        organizedData.licenseDetails.issueDate = formatDate(
          lines[index + 5]?.content
        );
        organizedData.licenseDetails.registrationNo = lines[index + 8]?.content;
        organizedData.licenseDetails.expiryDate = formatDate(
          lines[index + 11]?.content
        );
        organizedData.licenseDetails.tradeName = lines[index + 22]?.content;

        console.log(
          "License Details :",
          (organizedData.licenseDetails.licenseNumber =
            lines[index + 2]?.content)
        ); // Log license details section
        console.log(
          "License Details issueDate:",
          (organizedData.licenseDetails.issueDate = lines[index + 5]?.content)
        ); // Log license details section
        console.log(
          "License Details registrationNo:",
          (organizedData.licenseDetails.registrationNo =
            lines[index + 8]?.content)
        ); // Log license details section
        console.log(
          "License Details expiryDate shj:",
          (organizedData.licenseDetails.expiryDate = lines[index + 11]?.content)
        ); // Log license details section
        console.log(
          "License Details tradeName:",
          (organizedData.licenseDetails.tradeName = lines[index + 15]?.content)
        ); // Log license details section
      }
      if (content === "Trade Name") {
        organizedData.tradeInfo.tradeName = lines[index + 15]?.content;
        console.log("Trade Info:", organizedData.tradeInfo); // Log trade info section
      }
      if (content === "Legal status") {
        organizedData.legalStatus = lines[index + 1]?.content;
        console.log("Legal Status:", organizedData.legalStatus); // Log legal status section
      }
      if (content === "Investor No.") {
        let i = index;
        while (lines[i]?.content !== "أنشطة الرخصة") {
          const investor = {
            investorNo: lines[i]?.content,
            name: lines[i + 1]?.content,
            nationality: lines[i + 2]?.content,
            idOrPassport: lines[i + 3]?.content,
            role: lines[i + 4]?.content,
            shares: lines[i + 5]?.content,
          };
          organizedData.investors.push(investor);
          // console.log("Added Investor:", investor); // Log each investor added
          i += 6;
        }
      }
      if (content.includes("أنشطة الرخصة")) {
        organizedData.activities = lines[index + 1]?.content;
        console.log("Activities:", organizedData.activities); // Log activities section
      }
      if (content.includes("العنوان")) {
        organizedData.contactInfo.address = lines[index + 1]?.content;
        console.log("Address:", organizedData.contactInfo.address); // Log address
      }
      if (content.includes("رقم الهاتف المتحرك")) {
        organizedData.contactInfo.phone = lines[index + 1]?.content;
        console.log("Phone:", organizedData.contactInfo.phone); // Log phone number
      }
      if (content.includes("صندوق البريد")) {
        organizedData.contactInfo.poBox = lines[index + 1]?.content;
        console.log("PO Box:", organizedData.contactInfo.poBox); // Log PO Box
      }
      if (content.includes("البريد الالكتروني")) {
        organizedData.contactInfo.email = lines[index + 1]?.content;
        console.log("Email:", organizedData.contactInfo.email); // Log email address
      }
    });
    setResponse(organizedData);
    console.log("Final Organized Data:", organizedData); // Log the entire organized data before returning
    return organizedData;
  };
  ////////

  /////DUBAI FORMAT OCR READER

  const pollPDFDXBForResult = async (operationLocation) => {
    setLoading(true);

    const pollInterval = 3000; // Poll every 3 seconds

    const poll = async () => {
      setLoading(true);

      try {
        const pollResult = await axios({
          method: "GET",
          url: operationLocation, // Polling endpoint (operation-location from previous response)
          headers: {
            "Ocp-Apim-Subscription-Key": subscriptionKey,
          },
        });

        const { status, analyzeResult } = pollResult.data;
        console.log("DXB Poll result status:", status);
        console.log("DXB analyzeResult", analyzeResult);

        // Log pages content if available
        if (analyzeResult?.pages) {
          analyzeResult.pages.forEach((page, index) => {
            // console.log(`Page ${index + 1} lines:`, page.lines);
          });
        }

        // Check if the result is complete
        if (status === "succeeded") {
          setLoading(false);

          const lines = analyzeResult?.pages?.[0]?.lines || [];
          // console.log("Extracted lines:", lines);

          // Organize and set the response in a structured format
          const organizedData = organizeDXBData(lines); // Assuming organizeData function
          // console.log("Organized Data:", organizedData); // Log final organized data
          // setResponse(organizedData); // Store the final organized result
        } else if (status === "failed") {
          setLoading(false);
          console.error("OCR processing failed.");
        } else {
          // Still processing, keep polling
          setTimeout(poll, pollInterval);
        }
      } catch (error) {
        setLoading(false); // Stop loading in case of error
        console.error("Error during polling:", error);
      }
    };

    // Start polling immediately
    poll();
  };

  // Helper function to organize data
  const organizeDXBData = (lines) => {
    const organizedData = {
      licenseDetails: {},
      tradeInfo: {},
      legalStatus: {},
      investors: [],
      activities: "",
      contactInfo: {},
    };

    lines.forEach((line, index) => {
      const content = line.content;
      // console.log("Processing line:", content); // Log each line being processed

      if (content.includes("License Details")) {
        organizedData.licenseDetails.licenseNumber = lines[index + 2]?.content;
        organizedData.licenseDetails.issueDate = lines[index + 16]?.content;
        organizedData.licenseDetails.registrationNo =
          lines[index + 32]?.content;
        organizedData.licenseDetails.expiryDate = lines[index + 19]?.content;
        organizedData.licenseDetails.tradeName = lines[index + 13]?.content;

        console.log(
          "License Details :",
          (organizedData.licenseDetails.licenseNumber =
            lines[index + 2]?.content)
        ); // Log license details section
        console.log(
          "License Details issueDate:",
          (organizedData.licenseDetails.issueDate = lines[index + 16]?.content)
        ); // Log license details section
        console.log(
          "License Details registrationNo:",
          (organizedData.licenseDetails.registrationNo =
            lines[index + 32]?.content)
        ); // Log license details section
        console.log(
          "License Details expiryDate:",
          (organizedData.licenseDetails.expiryDate = lines[index + 19]?.content)
        ); // Log license details section
        console.log(
          "License Details tradeName:",
          (organizedData.licenseDetails.tradeName = lines[index + 13]?.content)
        ); // Log license details section
      }
      if (content === "Trade Name") {
        organizedData.tradeInfo.tradeName = lines[index + 13]?.content;
        console.log("Trade Info:", organizedData.tradeInfo); // Log trade info section
      }
      if (content === "Legal status") {
        organizedData.legalStatus = lines[index + 1]?.content;
        console.log("Legal Status:", organizedData.legalStatus); // Log legal status section
      }
      if (content === "Investor No.") {
        let i = index;
        while (lines[i]?.content !== "أنشطة الرخصة") {
          const investor = {
            investorNo: lines[i]?.content,
            name: lines[i + 1]?.content,
            nationality: lines[i + 2]?.content,
            idOrPassport: lines[i + 3]?.content,
            role: lines[i + 4]?.content,
            shares: lines[i + 5]?.content,
          };
          organizedData.investors.push(investor);
          console.log("Added Investor:", investor); // Log each investor added
          i += 6;
        }
      }
      if (content.includes("أنشطة الرخصة")) {
        organizedData.activities = lines[index + 1]?.content;
        console.log("Activities:", organizedData.activities); // Log activities section
      }
      if (content.includes("العنوان")) {
        organizedData.contactInfo.address = lines[index + 13]?.content;
        console.log("Address:", organizedData.contactInfo.address); // Log address
      }
      if (content.includes("رقم الهاتف المتحرك")) {
        organizedData.contactInfo.phone = lines[index + 1]?.content;
        console.log("Phone:", organizedData.contactInfo.phone); // Log phone number
      }
      if (content.includes("صندوق البريد")) {
        organizedData.contactInfo.poBox = lines[index + 1]?.content;
        console.log("PO Box:", organizedData.contactInfo.poBox); // Log PO Box
      }
      if (content.includes("البريد الالكتروني")) {
        organizedData.contactInfo.email = lines[index + 1]?.content;
        console.log("Email:", organizedData.contactInfo.email); // Log email address
      }
    });
    setResponse(organizedData);
    console.log("Final Organized Data:", organizedData); // Log the entire organized data before returning
    return organizedData;
  };
  //////

  /////RAK FORMAT OCR READER

  const pollPDFRAKForResult = async (operationLocation) => {
    setLoading(true);
    const pollInterval = 3000; // Poll every 3 seconds

    const poll = async () => {
      setLoading(true);

      try {
        const pollResult = await axios({
          method: "GET",
          url: operationLocation, // Polling endpoint (operation-location from previous response)
          headers: {
            "Ocp-Apim-Subscription-Key": subscriptionKey,
          },
        });

        const { status, analyzeResult } = pollResult.data;
        console.log("Poll result status:", status);
        console.log("analyzeResult", analyzeResult);

        // Log pages content if available
        if (analyzeResult?.pages) {
          analyzeResult.pages.forEach((page, index) => {
            console.log(`Page ${index + 1} lines:`, page.lines);
          });
        }

        // Check if the result is complete
        if (status === "succeeded") {
          setLoading(false);

          const lines = analyzeResult?.pages?.[0]?.lines || [];
          console.log("Extracted lines:", lines);

          // Organize and set the response in a structured format
          const organizedData = organizeRAKData(lines); // Assuming organizeData function
          console.log("Organized Data:", organizedData); // Log final organized data
          // setResponse(organizedData); // Store the final organized result
        } else if (status === "failed") {
          setLoading(false);
          console.error("OCR processing failed.");
        } else {
          // Still processing, keep polling
          setTimeout(poll, pollInterval);
        }
      } catch (error) {
        setLoading(false); // Stop loading in case of error
        console.error("Error during polling:", error);
      }
    };

    // Start polling immediately
    poll();
  };

  // Helper function to organize data
  const organizeRAKData = (lines) => {
    const organizedData = {
      licenseDetails: {},
      tradeInfo: {},
      legalStatus: {},
      investors: [],
      activities: "",
      contactInfo: {},
    };

    lines.forEach((line, index) => {
      const content = line.content;
      console.log("Processing line:", content); // Log each line being processed

      if (content.includes("License")) {
        organizedData.licenseDetails.licenseNumber = lines[index - 1]?.content;
        organizedData.licenseDetails.issueDate = lines[index + 19]?.content;
        organizedData.licenseDetails.registrationNo = lines[index + 8]?.content;
        organizedData.licenseDetails.expiryDate = lines[index + 25]?.content;
        organizedData.licenseDetails.tradeName = lines[index + 3]?.content;

        console.log(
          "License Details :",
          (organizedData.licenseDetails.licenseNumber =
            lines[index - 1]?.content)
        ); // Log license details section
        console.log(
          "License Details issueDate:",
          (organizedData.licenseDetails.issueDate = lines[index + 19]?.content)
        ); // Log license details section
        console.log(
          "License Details registrationNo:",
          (organizedData.licenseDetails.registrationNo =
            lines[index + 8]?.content)
        ); // Log license details section
        console.log(
          "License Details expiryDate:",
          (organizedData.licenseDetails.expiryDate = lines[index + 25]?.content)
        ); // Log license details section
        console.log(
          "License Details tradeName:",
          (organizedData.licenseDetails.tradeName = lines[index + 3]?.content)
        ); // Log license details section
      }
      if (content === "Trade Name") {
        organizedData.tradeInfo.tradeName = lines[index + 3]?.content;
        console.log("Trade Info:", organizedData.tradeInfo); // Log trade info section
      }
      if (content === "Legal status") {
        organizedData.legalStatus = lines[index + 1]?.content;
        console.log("Legal Status:", organizedData.legalStatus); // Log legal status section
      }
      if (content === "Investor No.") {
        let i = index;
        while (lines[i]?.content !== "أنشطة الرخصة") {
          const investor = {
            investorNo: lines[i]?.content,
            name: lines[i + 1]?.content,
            nationality: lines[i + 2]?.content,
            idOrPassport: lines[i + 3]?.content,
            role: lines[i + 4]?.content,
            shares: lines[i + 5]?.content,
          };
          organizedData.investors.push(investor);
          console.log("Added Investor:", investor); // Log each investor added
          i += 6;
        }
      }
      if (content.includes("أنشطة الرخصة")) {
        organizedData.activities = lines[index + 1]?.content;
        console.log("Activities:", organizedData.activities); // Log activities section
      }
      if (content.includes("العنوان")) {
        organizedData.contactInfo.address = lines[index + 1]?.content;
        console.log("Address:", organizedData.contactInfo.address); // Log address
      }
      if (content.includes("رقم الهاتف المتحرك")) {
        organizedData.contactInfo.phone = lines[index + 1]?.content;
        console.log("Phone:", organizedData.contactInfo.phone); // Log phone number
      }
      if (content.includes("صندوق البريد")) {
        organizedData.contactInfo.poBox = lines[index + 1]?.content;
        console.log("PO Box:", organizedData.contactInfo.poBox); // Log PO Box
      }
      if (content.includes("البريد الالكتروني")) {
        organizedData.contactInfo.email = lines[index + 1]?.content;
        console.log("Email:", organizedData.contactInfo.email); // Log email address
      }
    });
    setResponse(organizedData);
    console.log("Final Organized Data:", organizedData); // Log the entire organized data before returning
    return organizedData;
  };
  //////

  /////Abu DhabiFORMAT OCR READER
  const convertToISODate = (dateString) => {
    const [day, month, year] = dateString.split("/").map(Number);
    const date = new Date(year, month - 1, day);
    return isNaN(date.getTime()) ? null : date.toISOString().split("T")[0];
  };
  const pollPDFABUDForResult = async (operationLocation) => {
    setLoading(true);

    const pollInterval = 3000; // Poll every 3 seconds

    const poll = async () => {
      setLoading(true);

      try {
        const pollResult = await axios({
          method: "GET",
          url: operationLocation, // Polling endpoint (operation-location from previous response)
          headers: {
            "Ocp-Apim-Subscription-Key": subscriptionKey,
          },
        });

        const { status, analyzeResult } = pollResult.data;
        console.log("Poll result status:", status);
        console.log("analyzeResult", analyzeResult);

        // Log pages content if available
        if (analyzeResult?.pages) {
          analyzeResult.pages.forEach((page, index) => {
            console.log(`Page ${index + 1} lines:`, page.lines);
          });
        }

        // Check if the result is complete
        if (status === "succeeded") {
          setLoading(false);

          const lines = analyzeResult?.pages?.[0]?.lines || [];
          console.log("Extracted lines:", lines);

          // Organize and set the response in a structured format
          const organizedData = organizeABUDData(lines); // Assuming organizeData function
          console.log("Organized Data:", organizedData); // Log final organized data
          // setResponse(organizedData); // Store the final organized result
        } else if (status === "failed") {
          setLoading(false);
          console.error("OCR processing failed.");
        } else {
          // Still processing, keep polling
          setTimeout(poll, pollInterval);
        }
      } catch (error) {
        setLoading(false); // Stop loading in case of error
        console.error("Error during polling:", error);
      }
    };

    // Start polling immediately
    poll();
  };

  // Helper function to organize data
  const organizeABUDData = (lines) => {
    const organizedData = {
      licenseDetails: {},
      tradeInfo: {},
      legalStatus: {},
      owners: [],
      activities: [],
      contactInfo: {},
    };

    lines.forEach((line, index) => {
      const content = line.content;

      // License Details
      if (content === "License No") {
        organizedData.licenseDetails.licenseNumber = lines[index + 1]?.content;
      }
      if (content === "Issue Date") {
        const rawDate = lines[index + 1]?.content?.trim();
        console.log("@ISSUEDATE Raw Value:", rawDate);

        const formattedDate = convertToISODate(rawDate);
        if (rawDate) {
          organizedData.licenseDetails.issueDate = rawDate;
        } else {
          console.error("Invalid Issue Date Format:", rawDate);
        }
      }

      if (content === "Expiry Date") {
        const rawDate = lines[index + 1]?.content?.trim();
        console.log("@EXPIRYDATE Raw Value:", rawDate);

        const formattedDate = convertToISODate(rawDate);
        if (rawDate) {
          organizedData.licenseDetails.expiryDate = rawDate;
        } else {
          console.error("Invalid Expiry Date Format:", rawDate);
        }
      }

      // Legal Form
      if (content === "Legal Form") {
        organizedData.legalStatus = lines[index + 1]?.content;
      }

      // Trade Name
      if (content === "Trade Name") {
        organizedData.tradeInfo.tradeName = lines[index + 1]?.content;
      }

      // Owners / Partners
      if (content === "Owners / Partners" || content === "الملاك / الشركاء") {
        let i = index + 2; // Skipping "No" and "Role"
        while (
          lines[i] &&
          !lines[i].content.includes("Commercial Activities")
        ) {
          const owner = {
            no: lines[i]?.content,
            name: lines[i + 1]?.content,
            nationality: lines[i + 2]?.content,
            idOrPassport: lines[i + 3]?.content,
            role: lines[i + 4]?.content,
          };
          organizedData.owners.push(owner);
          i += 5; // Move to the next owner
        }
      }

      // Activities
      if (
        content.includes("Commercial Activities") ||
        content.includes("الأنشطة التجارية")
      ) {
        let i = index + 1;
        while (lines[i] && lines[i].content.startsWith("-")) {
          organizedData.activities.push(lines[i].content);
          i++;
        }
      }

      // Contact Information
      if (content === "Address" || content === "العنوان") {
        organizedData.contactInfo.address = lines[index + 1]?.content;
      }
      if (content === "Official Mobile" || content === "رقم التواصل الرسمي") {
        organizedData.contactInfo.phone = lines[index + 1]?.content;
      }
      if (
        content === "Official Emall" ||
        content === "البريد الإلكتروني الرسمي"
      ) {
        organizedData.contactInfo.email = lines[index + 1]?.content;
      }
    });
    setResponse(organizedData);
    console.log("Final Organized Data:", organizedData);
    return organizedData;
  };

  // const organizeABUDData = (lines) => {
  //   const organizedData = {
  //     licenseDetails: {},
  //     tradeInfo: {},
  //     legalStatus: {},
  //     investors: [],
  //     activities: "",
  //     contactInfo: {},
  //   };

  //   lines.forEach((line, index) => {
  //     const content = line.content;
  //     console.log("Processing line:", content); // Log each line being processed

  //     if (content.includes("License")) {
  //       organizedData.licenseDetails.licenseNumber = lines[index + 10]?.content;
  //       organizedData.licenseDetails.issueDate = lines[index + 26]?.content;
  //       organizedData.licenseDetails.registrationNo = lines[index + 8]?.content;
  //       organizedData.licenseDetails.expiryDate = lines[index + 32]?.content;
  //       organizedData.licenseDetails.tradeName = lines[index + 22]?.content;

  //       console.log(
  //         "License Details licenseNumber:",
  //         (organizedData.licenseDetails.licenseNumber =
  //           lines[index + 10]?.content)
  //       ); // Log license details section
  //       console.log(
  //         "License Details issueDate:",
  //         (organizedData.licenseDetails.issueDate = lines[index + 26]?.content)
  //       ); // Log license details section
  //       console.log(
  //         "License Details registrationNo:",
  //         (organizedData.licenseDetails.registrationNo =
  //           lines[index + 8]?.content)
  //       ); // Log license details section
  //       console.log(
  //         "License Details expiryDate:",
  //         (organizedData.licenseDetails.expiryDate = lines[index + 32]?.content)
  //       ); // Log license details section
  //       console.log(
  //         "License Details tradeName:",
  //         (organizedData.licenseDetails.tradeName = lines[index + 22]?.content)
  //       ); // Log license details section
  //     }
  //     if (content === "Trade Name") {
  //       organizedData.tradeInfo.tradeName = lines[index + 22]?.content;
  //       console.log("Trade Info:", organizedData.tradeInfo); // Log trade info section
  //     }
  //     if (content === "Legal status") {
  //       organizedData.legalStatus = lines[index + 1]?.content;
  //       console.log("Legal Status:", organizedData.legalStatus); // Log legal status section
  //     }
  //     if (content === "Investor No.") {
  //       let i = index;
  //       while (lines[i]?.content !== "أنشطة الرخصة") {
  //         const investor = {
  //           investorNo: lines[i]?.content,
  //           name: lines[i + 1]?.content,
  //           nationality: lines[i + 2]?.content,
  //           idOrPassport: lines[i + 3]?.content,
  //           role: lines[i + 4]?.content,
  //           shares: lines[i + 5]?.content,
  //         };
  //         organizedData.investors.push(investor);
  //         console.log("Added Investor:", investor); // Log each investor added
  //         i += 6;
  //       }
  //     }
  //     if (content.includes("أنشطة الرخصة")) {
  //       organizedData.activities = lines[index + 1]?.content;
  //       console.log("Activities:", organizedData.activities); // Log activities section
  //     }
  //     if (content.includes("العنوان")) {
  //       organizedData.contactInfo.address = lines[index + 1]?.content;
  //       console.log("Address:", organizedData.contactInfo.address); // Log address
  //     }
  //     if (content.includes("رقم الهاتف المتحرك")) {
  //       organizedData.contactInfo.phone = lines[index + 1]?.content;
  //       console.log("Phone:", organizedData.contactInfo.phone); // Log phone number
  //     }
  //     if (content.includes("صندوق البريد")) {
  //       organizedData.contactInfo.poBox = lines[index + 1]?.content;
  //       console.log("PO Box:", organizedData.contactInfo.poBox); // Log PO Box
  //     }
  //     if (content.includes("البريد الالكتروني")) {
  //       organizedData.contactInfo.email = lines[index + 1]?.content;
  //       console.log("Email:", organizedData.contactInfo.email); // Log email address
  //     }
  //   });
  //   setResponse(organizedData);
  //   console.log("Final Organized Data:", organizedData); // Log the entire organized data before returning
  //   return organizedData;
  // };
  //////
  /////FUJRIRAH FORMAT OCR READER

  const pollPDFFUJForResult = async (operationLocation) => {
    setLoading(true);
    const pollInterval = 3000; // Poll every 3 seconds

    const poll = async () => {
      setLoading(true);

      try {
        const pollResult = await axios({
          method: "GET",
          url: operationLocation, // Polling endpoint (operation-location from previous response)
          headers: {
            "Ocp-Apim-Subscription-Key": subscriptionKey,
          },
        });

        const { status, analyzeResult } = pollResult.data;
        console.log("Poll result status:", status);
        console.log("analyzeResult", analyzeResult);

        // Extract all pages content
        let content =
          analyzeResult?.pages?.map((page) => page.content).join("\n") || "";
        console.log("Extracted content:", content);

        // Log each page's lines
        const lines = analyzeResult?.pages?.flatMap((page) => page.lines) || [];
        console.log("Extracted lines:", lines);

        if (status === "succeeded") {
          setLoading(false);

          // Organize and set the response in a structured format
          const organizedData = organizeFUJData(lines); // Assuming organizeData function
          console.log("Organized Data:", organizedData); // Log final organized data
          // setResponse(organizedData); // Store the final organized result
        } else if (status === "failed") {
          setLoading(false);
          console.error("OCR processing failed.");
        } else {
          // Still processing, keep polling
          setTimeout(poll, pollInterval);
        }
      } catch (error) {
        setLoading(false); // Stop loading in case of error
        console.error("Error during polling:", error);
      }
    };

    // Start polling immediately
    poll();
  };

  const organizeFUJData = (lines) => {
    const organizedData = {
      licenseDetails: {},
      tradeInfo: {},
      legalStatus: {},
      investors: [],
      activities: "",
      contactInfo: {},
    };

    lines.forEach((line, index) => {
      const content = line.content;
      console.log("Processing line:", content); // Log each line being processed

      // License Details extraction
      if (content.includes("License")) {
        console.log("Original lines:", lines);

        organizedData.licenseDetails.licenseNumber = lines[index + 2]?.content;
        organizedData.licenseDetails.issueDate = lines[index + 26]?.content;
        organizedData.licenseDetails.registrationNo = lines[index + 2]?.content;
        organizedData.licenseDetails.expiryDate = lines[index + 29]?.content;
        organizedData.licenseDetails.tradeName = lines[index + 16]?.content
          ?.replace("BL. Name", "")
          .trim();

        console.log("License Details:", organizedData.licenseDetails);
        console.log(
          "organizedData.licenseDetails.tradeName",
          organizedData.licenseDetails.tradeName
        );
      }
      // Legal Status extraction
      if (content === "Legal status") {
        organizedData.legalStatus = lines[index + 1]?.content;
        console.log("Legal Status:", organizedData.legalStatus); // Log legal status section
      }

      // Investors extraction
      if (content === "Investor No.") {
        let i = index;
        while (lines[i]?.content !== "أنشطة الرخصة") {
          const investor = {
            investorNo: lines[i]?.content,
            name: lines[i + 1]?.content,
            nationality: lines[i + 2]?.content,
            idOrPassport: lines[i + 3]?.content,
            role: lines[i + 4]?.content,
            shares: lines[i + 5]?.content,
          };
          organizedData.investors.push(investor);
          console.log("Added Investor:", investor); // Log each investor added
          i += 6;
        }
      }

      // Activities extraction
      if (content.includes("أنشطة الرخصة")) {
        organizedData.activities = lines[index + 1]?.content;
        console.log("Activities:", organizedData.activities); // Log activities section
      }

      // Contact Info extraction (address, phone, PO Box, email)
      if (content.includes("العنوان")) {
        organizedData.contactInfo.address = lines[index + 1]?.content;
        console.log("Address:", organizedData.contactInfo.address); // Log address
      }
      if (content.includes("رقم الهاتف المتحرك")) {
        organizedData.contactInfo.phone = lines[index + 1]?.content;
        console.log("Phone:", organizedData.contactInfo.phone); // Log phone number
      }
      if (content.includes("صندوق البريد")) {
        organizedData.contactInfo.poBox = lines[index + 1]?.content;
        console.log("PO Box:", organizedData.contactInfo.poBox); // Log PO Box
      }
      if (content.includes("البريد الالكتروني")) {
        organizedData.contactInfo.email = lines[index + 1]?.content;
        console.log("Email:", organizedData.contactInfo.email); // Log email address
      }
    });

    setResponse(organizedData);
    console.log("Final Organized Data:", organizedData); // Log the entire organized data before returning
    return organizedData;
  };

  ////
  ///UAQ FORMAT OCR READER
  const detectTradeLicenseFormat = (lines) => {
    const textContent = lines.map((line) => line.content.trim().toLowerCase());

    // Check if the document contains "UAQ Free Trade Zone" (case insensitive)
    if (textContent.some((text) => text.includes("uaq free trade zone"))) {
      return "UAQ_Format_2"; // Call `organizeUAQDataSec`
    }

    return "UAQ_Format_1"; // Default to `organizeUAQData`
  };

  const pollPDFUAQForResult = async (operationLocation) => {
    setLoading(true);
    const pollInterval = 3000; // Poll every 3 seconds

    const poll = async () => {
      setLoading(true);

      try {
        const pollResult = await axios({
          method: "GET",
          url: operationLocation,
          headers: {
            "Ocp-Apim-Subscription-Key": subscriptionKey,
          },
        });

        const { status, analyzeResult } = pollResult.data;
        console.log("Poll result status:", status);
        console.log("analyzeResult", analyzeResult);

        if (status === "succeeded") {
          setLoading(false);

          const lines = analyzeResult?.pages?.[0]?.lines || [];
          console.log("Extracted lines:", lines);

          // **Determine the format**
          const formatType = detectTradeLicenseFormat(lines);
          console.log("Detected Format:", formatType);

          // **Call the appropriate function**
          const organizedData =
            formatType === "UAQ_Format_2"
              ? organizeUAQDataSec(lines)
              : organizeUAQData(lines);

          console.log("Final Organized Data:", organizedData);
        } else if (status === "failed") {
          setLoading(false);
          console.error("OCR processing failed.");
        } else {
          // Still processing, keep polling
          setTimeout(poll, pollInterval);
        }
      } catch (error) {
        setLoading(false);
        console.error("Error during polling:", error);
      }
    };

    poll();
  };

  // Helper function to organize UAQ Format 1 data
  const organizeUAQData = (lines) => {
    const organizedData = {
      licenseDetails: {},
      tradeInfo: {},
      legalStatus: {},
      investors: [],
      contactInfo: {},
      activities: "",
    };

    for (let i = 0; i < lines.length - 1; i++) {
      const value = lines[i]?.content?.trim();
      const key = lines[i + 1]?.content?.trim();

      switch (key) {
        case "License Number":
        case "رقم الرخصة":
          organizedData.licenseDetails.licenseNumber = value;
          break;
        case "Trade Name":
        case "الإسم التجاري":
          organizedData.tradeInfo.tradeName = value;
          break;
        case "Legal Form":
        case "الشكل القانوني":
          organizedData.legalStatus.name = value;
          break;
        case "Issue Date":
        case "تاريخ الإصدار":
          organizedData.licenseDetails.issueDate = value;
          break;
        case "Expiry Date":
        case "تاريخ الإنتهاء":
          organizedData.licenseDetails.expiryDate = value;
          break;
        case "Registration No":
        case "رقم السجل التجاري":
          organizedData.licenseDetails.registrationNo = value;
          break;
        case "Region":
        case "المنطقة":
          organizedData.contactInfo.region = value;
          break;
        case "Street":
        case "الشارع":
          organizedData.contactInfo.street = value;
          break;
        case "Mobile":
        case "الهاتف المحمول":
          organizedData.contactInfo.mobile = value;
          break;
        case "Email":
        case "البريد الالكتروني":
          organizedData.contactInfo.email = value;
          break;
        case "P.O.Box":
        case "صندوق البريد":
          organizedData.contactInfo.poBox = value;
          break;
        case "Name":
        case "الإسم":
          if (i + 6 < lines.length) {
            // Prevent index errors
            const investor = {
              name: value,
              nationality: lines[i + 2]?.content?.trim() || "N/A",
              role: lines[i + 4]?.content?.trim() || "N/A",
              share: lines[i + 6]?.content?.trim() || "N/A",
            };
            organizedData.investors.push(investor);
            i += 6; // Skip to the next investor
          }
          break;
      }
    }
    setResponse(organizedData);
    console.log("Organized Data:", organizedData);
    return organizedData;
  };

  // Helper function to organize UAQ Format 2 data
  const organizeUAQDataSec = (lines) => {
    const organizedData = {
      licenseDetails: {},
      tradeInfo: {},
      legalStatus: {},
      investors: [],
      contactInfo: {},
      activities: "",
    };

    for (let i = 0; i < lines.length - 1; i++) {
      const value = lines[i]?.content?.trim();
      const key = lines[i + 1]?.content?.trim();

      switch (key) {
        case "LICENSE NO.":
        case "رقم الرخصة":
          organizedData.licenseDetails.licenseNumber = value;
          break;
        case "OPERATING NAME":
        case "الإسم التجاري":
          organizedData.tradeInfo.tradeName = value;
          break;
        case "TYPE OF LICENSE":
        case "نوع الرخصة":
          organizedData.legalStatus.name = value;
          break;
        case "ISSUE DATE":
        case "تاريخ الإصدار":
          organizedData.licenseDetails.issueDate = value;
          break;
        case "VALID TILL":
        case "تاريخ الإنتهاء":
          organizedData.licenseDetails.expiryDate = value;
          break;
        case "MANAGER":
        case "المدير":
          organizedData.licenseDetails.manager = value;
          break;
        case "ADDRESS":
        case "العنوان":
          organizedData.contactInfo.address = value;
          break;
        case "ACTIVITY":
        case "النشاط":
          organizedData.activities = value;
          break;
        case "LICENSEE":
        case "صاحب الرخصة":
          organizedData.licenseDetails.licensee = value;
          break;
      }
    }

    setResponse(organizedData);
    console.log("Organized Data:", organizedData);
    return organizedData;
  };

  const pollPDFAJMANForResult = async (operationLocation) => {
    setLoading(true);

    const pollInterval = 3000; // Poll every 3 seconds

    const poll = async () => {
      setLoading(true);

      try {
        const pollResult = await axios({
          method: "GET",
          url: operationLocation, // Polling endpoint (operation-location from previous response)
          headers: {
            "Ocp-Apim-Subscription-Key": subscriptionKey,
          },
        });

        const { status, analyzeResult } = pollResult.data;
        console.log("Poll result status:", status);
        console.log("analyzeResult", analyzeResult);

        // Log pages content if available
        if (analyzeResult?.pages) {
          analyzeResult.pages.forEach((page, index) => {
            console.log(`Page ${index + 1} lines:`, page.lines);
          });
        }

        // Check if the result is complete
        if (status === "succeeded") {
          setLoading(false);
          const lines = analyzeResult?.pages?.[0]?.lines || [];
          console.log("Extracted lines:", lines);

          // Organize and set the response in a structured format
          const organizedData = organizeAJMANData(lines); // Assuming organizeData function
          console.log("Organized Data:", organizedData); // Log final organized data
          // setResponse(organizedData); // Store the final organized result
        } else if (status === "failed") {
          setLoading(false);
          console.error("OCR processing failed.");
        } else {
          // Still processing, keep polling
          setTimeout(poll, pollInterval);
        }
      } catch (error) {
        setLoading(false); // Stop loading in case of error
        console.error("Error during polling:", error);
      }
    };

    // Start polling immediately
    poll();
  };
  const organizeAJMANData = (lines) => {
    const organizedData = {
      licenseDetails: {},
      tradeInfo: {},
      legalStatus: {},
      investors: [],
      activities: "",
      contactInfo: {},
    };

    // Helper Functions
    const extractDate = (content) => {
      const dateRegex = /\b\d{2}-\d{2}-\d{4}\b/;
      const match = content.match(dateRegex);
      return match ? match[0] : "";
    };

    const convertToISOFormat = (dateString) => {
      if (!dateString) return "";
      const [day, month, year] = dateString.split("-");
      return `${year}-${month}-${day}`;
    };

    lines.forEach((line, index) => {
      const content = line.content;

      // License Details - Check for 'رقم الرخصة' or 'License No.'
      if (content.includes("رقم الرخصة") || content.includes("License No.")) {
        const licenseNumber = lines[index + 1]?.content;
        if (licenseNumber && /^\d+$/.test(licenseNumber)) {
          organizedData.licenseDetails.licenseNumber = licenseNumber;
        }

        // Extract issue date and expiry date
        const issueDateLine = lines.find((line) =>
          line.content.includes("تاريخ الاصدار")
        );
        const expiryDateLine = lines.find((line) =>
          line.content.includes("تاريخ الانتهاء")
        );

        if (issueDateLine) {
          const issueDate = extractDate(issueDateLine.content);
          organizedData.licenseDetails.issueDate =
            convertToISOFormat(issueDate);
        }

        if (expiryDateLine) {
          const expiryDate = extractDate(expiryDateLine.content);
          organizedData.licenseDetails.expiryDate =
            convertToISOFormat(expiryDate);
        }
      }

      // **Trade Name**
      if (content === "Trade Name" || content.includes("الاسم التجاري")) {
        // Check next line for trade name
        const tradeNameLine = lines[index + 1]?.content;
        if (tradeNameLine && !tradeNameLine.includes("الشكل القانوني")) {
          // avoid capturing Legal Form
          organizedData.tradeInfo.tradeName = tradeNameLine;
        }
      }

      // **Legal Status**
      if (content === "Legal Form" || content.includes("الشكل القانوني")) {
        // Check next line for legal form
        const legalFormLine = lines[index + 1]?.content;
        if (legalFormLine) {
          organizedData.legalStatus = legalFormLine;
        }
      }

      // **Investors**
      if (content === "Investor No.") {
        let i = index + 1;
        while (lines[i]?.content !== "Activities") {
          const investor = {
            investorNo: lines[i]?.content,
            name: lines[i + 1]?.content,
            nationality: lines[i + 2]?.content,
            idOrPassport: lines[i + 3]?.content,
            role: lines[i + 4]?.content,
            shares: lines[i + 5]?.content,
          };
          organizedData.investors.push(investor);
          i += 6;
        }
      }

      // **Activities**
      if (content.includes("Activities")) {
        organizedData.activities = lines[index + 1]?.content;
      }

      // **Contact Information**
      if (content.includes("Address")) {
        organizedData.contactInfo.address = lines[index + 1]?.content;
      }
      if (content.includes("Phone")) {
        organizedData.contactInfo.phone = lines[index + 1]?.content;
      }
      if (content.includes("PO Box")) {
        organizedData.contactInfo.poBox = lines[index + 1]?.content;
      }
      if (content.includes("Email")) {
        organizedData.contactInfo.email = lines[index + 1]?.content;
      }
    });

    // Debugging Information
    console.log("Final Organized Data:", organizedData);
    setResponse(organizedData);
    return organizedData;
  };

  // Helper function to organize data
  // const organizeAJMANData = (lines) => {
  //   const organizedData = {
  //     licenseDetails: {},
  //     tradeInfo: {},
  //     legalStatus: {},
  //     investors: [],
  //     activities: "",
  //     contactInfo: {},
  //   };

  //   lines.forEach((line, index) => {
  //     const content = line.content;
  //     console.log("Processing line:", content); // Log each line being processed
  //     // console.log("@Processing line:", lines[index + 6]); // Log each line being processed
  //     // console.log("@Processing line:", lines[index]); // Log each line being processed

  //     if (content.includes("License Details")) {
  //       const extractDate = (content) => {
  //         // Regular expression to match dates in the format DD-MM-YYYY
  //         const dateRegex = /\b\d{2}-\d{2}-\d{4}\b/;
  //         const match = content.match(dateRegex);

  //         // If a match is found, return it; otherwise, return an empty string
  //         return match ? match[0] : "";
  //       };

  //       // Example usage
  //       const issueDateContent = lines[index + 8]?.content;
  //       const expiryDateContent = lines[index + 9]?.content;
  //       const convertToISOFormat = (dateString) => {
  //         if (!dateString) return ""; // Handle null or undefined values

  //         // Split the date string by the dash separator
  //         const [day, month, year] = dateString.split("-");

  //         // Return the date in `YYYY-MM-DD` format
  //         return `${year}-${month}-${day}`;
  //       };
  //       const issueDate = extractDate(issueDateContent); // Output: "29-11-2018"
  //       const expiryDate = extractDate(expiryDateContent); // Output: "24-11-2023"
  //       console.log("@FUCKING1", lines[index + 1]);
  //       console.log("@FUCKING2", lines[index]);

  //       console.log("@Issue Date:", issueDate);
  //       console.log("@Expiry Date:", expiryDate);
  //       organizedData.licenseDetails.licenseNumber = lines[index + 1]?.content;
  //       organizedData.licenseDetails.issueDate = convertToISOFormat(issueDate);
  //       organizedData.licenseDetails.registrationNo = lines[index + 8]?.content;
  //       organizedData.licenseDetails.expiryDate =
  //         convertToISOFormat(expiryDate);
  //       organizedData.licenseDetails.tradeName = lines[index + 3]?.content;

  //       console.log(
  //         "License Details :",
  //         (organizedData.licenseDetails.licenseNumber =
  //           lines[index + 1]?.content)
  //       ); // Log license details section
  //       console.log(
  //         "License Details issueDate:",
  //         organizedData.licenseDetails.issueDate
  //       ); // Log license details section
  //       console.log(
  //         "License Details registrationNo:",
  //         (organizedData.licenseDetails.registrationNo =
  //           lines[index + 8]?.content)
  //       ); // Log license details section
  //       console.log(
  //         "License Details expiryDate:",
  //         organizedData.licenseDetails.expiryDate
  //       ); // Log license details section
  //       console.log(
  //         "License Details tradeName:",
  //         (organizedData.licenseDetails.tradeName = lines[index + 3]?.content)
  //       ); // Log license details section
  //     }

  //     if (content === "Trade Name") {
  //       organizedData.tradeInfo.tradeName = lines[index + 6]?.content;
  //       console.log("Trade Info:", organizedData.tradeInfo); // Log trade info section
  //     }
  //     if (content === "Legal status") {
  //       organizedData.legalStatus = lines[index + 1]?.content;
  //       console.log("Legal Status:", organizedData.legalStatus); // Log legal status section
  //     }
  //     if (content === "Investor No.") {
  //       let i = index;
  //       while (lines[i]?.content !== "أنشطة الرخصة") {
  //         const investor = {
  //           investorNo: lines[i]?.content,
  //           name: lines[i + 1]?.content,
  //           nationality: lines[i + 2]?.content,
  //           idOrPassport: lines[i + 3]?.content,
  //           role: lines[i + 4]?.content,
  //           shares: lines[i + 5]?.content,
  //         };
  //         organizedData.investors.push(investor);
  //         console.log("Added Investor:", investor); // Log each investor added
  //         i += 6;
  //       }
  //     }
  //     if (content.includes("أنشطة الرخصة")) {
  //       organizedData.activities = lines[index + 1]?.content;
  //       console.log("Activities:", organizedData.activities); // Log activities section
  //     }
  //     if (content.includes("العنوان")) {
  //       organizedData.contactInfo.address = lines[index + 1]?.content;
  //       console.log("Address:", organizedData.contactInfo.address); // Log address
  //     }
  //     if (content.includes("رقم الهاتف المتحرك")) {
  //       organizedData.contactInfo.phone = lines[index + 1]?.content;
  //       console.log("Phone:", organizedData.contactInfo.phone); // Log phone number
  //     }
  //     if (content.includes("صندوق البريد")) {
  //       organizedData.contactInfo.poBox = lines[index + 1]?.content;
  //       console.log("PO Box:", organizedData.contactInfo.poBox); // Log PO Box
  //     }
  //     if (content.includes("البريد الالكتروني")) {
  //       organizedData.contactInfo.email = lines[index + 1]?.content;
  //       console.log("Email:", organizedData.contactInfo.email); // Log email address
  //     }
  //   });
  //   setResponse(organizedData);
  //   console.log("Final Organized Data:", organizedData); // Log the entire organized data before returning
  //   console.log("FUCKING<><>< 1", response.licenseDetails.issueDate);
  //   console.log("FUCKING<><>< 2", response.licenseDetails.expiryDate);
  //   console.log("FUCKING<><>< 3", response.licenseDetails);

  //   return organizedData;
  // };

  //////
  // Function to handle ID Back file input change and convert to base64

  const handleIDBACKuploadFileChange = (event) => {
    uploadFrontPicture(); // Assuming you need to call this function for front image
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
      // alert("Please select a file");
      return;
    }

    // For back ID image, no OCR call is needed
    // console.log("Back ID image uploaded successfully.");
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
  const extractMIMETypeAndBase64 = (dataUrl) => {
    const regex = /^data:(image\/\w+|application\/pdf);base64,(.+)/;
    const match = dataUrl.match(regex);

    if (match && match.length === 3) {
      const mimeType = match[1]; // Extract the correct MIME type
      const base64Data = match[2]; // Extract Base64 data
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
          // console.log("CALLEDIDFRONT><", dataUrl);
          setSelectedIDFrontCroppedImage(dataUrl);
          setSelectedIDFrontImage(dataUrl);
        } else if (imageType === "back") {
          setSelectedIDBackImage(dataUrl);
        } else if (imageType === "selfie") {
          // console.log("CALLEDIDSElfie><", dataUrl);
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
      setLoading(false);
      console.error("No base64 data for the front image");
      toast.error("Please select and upload a valid ID front image.");
      return;
    }

    // setLoading(true);
    // console.log("FrontBase64", selectedIDFrontImageBase64);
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
    // console.log("selectedIDFrontImageBase64", selectedIDFrontImageBase64);

    // const byteArray = base64ToByteArray(selectedIDFrontImageBase64);
    // console.log("byteArray", byteArray);
    // const CompanyCode = companyDetails.companyCode;
    // const UserName = companyDetails.userlogin;
    // const Password = companyDetails.userpwd;
    // const ClientName = companyDetails.companyName;
    const data = {
      E_KYC_KEY: "D8B08F37-2DEA-4A41-922E-CD815F6B6B70",
      CUSTOMER_GID: authUser.ROW_ID_GID,
      Document_NO: (formData.licensenumber || formData.idNumber || "").replace(
        /-/g,
        ""
      ),
      Document_issue_Date: formData.issueDate,
      Document_expiry_Date: formData.expiryDate,

      doc_MASTER_DETAILS:
        formData.idTypeName +
        (formData.idTypeName === "Passport" ? "" : " front"),
      remarks: "uploaded by Digital Onboarding",
      doc_name:
        formData.idTypeName === "Emirates ID" ? "EID.png" : "Passport.png",
      doc_Base64: selectedIDFrontImageBase64,
      Doccument_Master_type: "1",
      nDocId: nDocId,
      filePath: filePath,
    };

    // if (!data.ROW_ID_GID || !data.Email) {
    //   console.error("User details are incomplete");
    //   toast.error("User details are incomplete. Please try again.");
    //   setLoading(false);
    //   return;
    // }
    console.log("@data", data);

    SAVE_CUSTOMER_DOCUMENT_IIAPI(data, IMGBASE64ResponseHandler);
  };

  const uploadBackPicture = (base64String) => {
    if (!selectedIDFrontImageBase64) {
      setLoading(false);
      console.error("No base64 data for the front image");
      toast.error("Please select and upload a valid ID front image.");
      return;
    }

    // setLoading(true);
    // console.log("BasicBase64", selectedIDBackImageBase64);
    // const CompanyCode = companyDetails.companyCode;
    // const UserName = companyDetails.userlogin;
    // const Password = companyDetails.userpwd;
    const data = {
      E_KYC_KEY: "D8B08F37-2DEA-4A41-922E-CD815F6B6B70",
      CUSTOMER_GID: authUser.ROW_ID_GID,
      Document_NO: (formData.licensenumber || formData.idNumber || "").replace(
        /-/g,
        ""
      ),
      Document_issue_Date: formData.issueDate,
      Document_expiry_Date: formData.expiryDate,

      doc_MASTER_DETAILS: formData.idTypeName + " back",
      remarks: "uploaded by Digital Onboarding",
      doc_name: "EIDBACK.png",
      doc_Base64: selectedIDBackImageBase64,
      nDocId: idBacknDocId,
      filePath: idBackFilePath,
    };

    // if (!data.ROW_ID_GID || !data.Email) {
    //   console.error("User details are incomplete");
    //   toast.error("User details are incomplete. Please try again.");
    //   setLoading(false);
    //   return;
    // }

    SAVE_CUSTOMER_DOCUMENT_IIAPI(data, IDBACKIMGBASE64ResponseHandler);
  };

  const SELFIEIMG64ResponseHandler = async (res) => {
    setLoading(true);
    // console.log("IMGBASE64Resp");
    // console.log(res.responseBody.children[0]);
    let ErrorMsg = res.responseBody.children[0];
    let ErrorMsgV = res.responseBody.children[2];
    // console.log("ErorMsg");
    // console.log(ErrorMsgV.value);
    // console.log(ErrorMsg.value);
    if (ErrorMsg.value !== "false") {
      setLoading(false);
      toast.error(ErrorMsgV.value);
    } else {
      setLoading(false);

      let data = res.responseBody.children[2];
      // console.log("dara");
      // console.log(data);
      if (data !== "") {
        setLoading(false);
        // console.log(data.value);
      } else {
        toast.error(ErrorMsgV.value);
      }
    }
  };

  const IMGBASE64ResponseHandler = async (res) => {
    console.log("@RESPIMG@@@", res.responseBody.children[4]); // Logs the objDocSaveDetails structure

    const errorMsg = res.responseBody.children[0]?.value;
    const errorMsg1 = res.responseBody.children[2]?.value;

    if (errorMsg !== "2") {
      setLoading(false);
      toast.error(errorMsg1);
    } else {
      // Extracting document details from objDocSaveDetails
      const docSaveDetails =
        res.responseBody.children[4]?.children[0]?.children || [];

      const documentDetails = docSaveDetails.map((item) => ({
        name: item.name,
        value: item.value,
      }));

      console.log("Extracted Document Details:", documentDetails);
      setNDocId(documentDetails[8].value);
      setFilePath(documentDetails[9].value);
      console.log("Extracted Document Details@2:", documentDetails[8].value);
      console.log("Extracted Document Details@3:", documentDetails[9].value);

      if (documentDetails.length > 0) {
        setLoading(false);
        // You can use documentDetails for further processing (e.g., saving, displaying in UI)
      } else {
        setLoading(false);
        toast.error("Something went wrong!!");
      }
    }
  };
  const IDBACKIMGBASE64ResponseHandler = async (res) => {
    console.log("@RESPIMG@@@", res.responseBody.children[4]); // Logs the objDocSaveDetails structure

    const errorMsg = res.responseBody.children[0]?.value;
    const errorMsg1 = res.responseBody.children[2]?.value;

    if (errorMsg !== "2") {
      setLoading(false);
      toast.error(errorMsg1);
    } else {
      // Extracting document details from objDocSaveDetails
      const docSaveDetails =
        res.responseBody.children[4]?.children[0]?.children || [];

      const documentDetails = docSaveDetails.map((item) => ({
        name: item.name,
        value: item.value,
      }));

      console.log("Extracted Document Details:", documentDetails);
      setIDBACKNDocId(documentDetails[8].value);
      setIDBACKFilePath(documentDetails[9].value);
      console.log(
        "Extracted Document IDBACK Details@2:",
        documentDetails[8].value
      );
      console.log(
        "Extracted Document IDBACK Details@3:",
        documentDetails[9].value
      );

      if (documentDetails.length > 0) {
        setLoading(false);
        // You can use documentDetails for further processing (e.g., saving, displaying in UI)
      } else {
        setLoading(false);
        toast.error("Something went wrong!!");
      }
    }
  };
  ////////////////////*****************E N D***************\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
  const validateFields = () => {
    const newErrors = {};
    // console.log("@formData.idType", formData.idType);
    // console.log("@formData.idType", formData.idTypeName);

    // Validation based on the current step
    if (step === 1) {
      // Validation for Step 1
      if (!formData.customerType) {
        setLoading(false);
        newErrors.customerType = "Customer Type is required";
      }
    } else if (step === 2) {
      console.log("Step 2", formData);

      // Validation for Step 2
      if (!formData.idType || formData.idType === "") {
        setLoading(false);
        newErrors.idType = "ID Type is required";
      }
    } else if (step === 3) {
      // Validation for Step 3

      if (formData.idTypeName === "Emirates ID") {
        // Check for front and back images for Emirates ID
        if (!selectedIDFrontCroppedImage && !selectedIDBackImage) {
          setLoading(false);
          newErrors.idFrontStep3 =
            "Please upload the front of " + formData.idTypeName + ".";
        }
        if (!selectedIDBackImage) {
          setLoading(false);

          newErrors.idBackStep3 =
            "Please upload the back of " + formData.idTypeName + ".";
        }
      } else if (formData.idTypeName === "GCC National ID") {
        // Check for front and back images for GCC National ID
        if (!selectedIDFrontCroppedImage && !selectedIDBackImage) {
          setLoading(false);

          newErrors.idFrontStep3 =
            "Please upload the front of " + formData.idTypeName + ".";
        }
        if (!selectedIDBackImage) {
          setLoading(false);

          newErrors.idBackStep3 =
            "Please upload the back of " + formData.idTypeName + ".";
        }
      } else {
        // For other ID types (e.g., passports), check for the front image only
        if (!selectedIDFrontCroppedImage) {
          setLoading(false);

          newErrors.passportFrontStep3 =
            "Please upload the front of " + formData.idTypeName + ".";
        }
        if (!selectedIDFrontCroppedImage) {
          setLoading(false);

          newErrors.idFrontStep3 =
            "Please upload the front of " + formData.idTypeName + ".";
        }
      }
    } else if (step === 4) {
      if (formData.customerType === "natural") {
        // Validation for Natural Persons
        if (!formData.firstName && !response?.LastName?.content) {
          setLoading(false);

          newErrors.firstName = "First Name is required";
        }

        if (!formData.lastName && !response?.FirstName?.content) {
          setLoading(false);

          newErrors.lastName = "Last Name is required";
        }
        if (!formData.dateOfBirth && !response?.DateOfBirth?.content) {
          setLoading(false);

          newErrors.dateOfBirth = "Date of birth is required";
        }
        if (!formData.profession || formData.profession === "") {
          setLoading(false);

          newErrors.profession = "Profession is required";
        }

        if (
          (!formData.nationality && !response?.Nationality?.content) ||
          formData.nationality === ""
        ) {
          setLoading(false);

          newErrors.nationality = "Nationality is required";
        }

        if (!formData.idType || formData.idType === "") {
          setLoading(false);

          newErrors.idType = "ID Type is required";
        }

        if (!formData.idNumber && !response?.DocumentNumber?.content) {
          setLoading(false);

          newErrors.idNumber = "ID Number is required.";
        }

        if (!formData.countryOfBirth || formData.countryOfBirth === "") {
          setLoading(false);

          newErrors.countryOfBirth = "Country of Birth is required";
        }

        if (!formData.occupation || formData.occupation === "") {
          setLoading(false);

          newErrors.occupation = "Occupation is required";
        }

        if (!formData.sourceOfWealth || formData.sourceOfWealth === "") {
          setLoading(false);

          newErrors.sourceOfWealth = "Source of Wealth is required";
        }

        if (!formData.pep || formData.pep === "") {
          setLoading(false);

          newErrors.pep = "PEP is required";
        }

        if (!formData.sourceOfFunds || formData.sourceOfFunds === "") {
          setLoading(false);

          newErrors.sourceOfFunds = "Source of Funds is required";
        }

        if (!formData.residencyStatus || formData.residencyStatus === "") {
          setLoading(false);

          newErrors.residencyStatus = "Residency Status is required";
        }
      } else if (formData.customerType === "legal") {
        // Validation for Legal Entities
        if (
          formData.legalName === "" &&
          !formData.legalName &&
          !response.licenseDetails?.tradeName &&
          !response.tradeInfo?.tradeName
        ) {
          setLoading(false);

          newErrors.legalName = "Legal Name is required";
        }

        if (!formData.businessActivity || formData.businessActivity === "") {
          setLoading(false);

          newErrors.businessActivity = "Business Activity is required";
        }

        if (!formData.incorporationDate || formData.incorporationDate === "") {
          setLoading(false);

          newErrors.incorporationDate = "Incorporation Date is required";
        }

        if (
          !formData.countryIncorporation ||
          formData.countryIncorporation === ""
        ) {
          setLoading(false);

          newErrors.countryIncorporation =
            "Country of Incorporation is required";
        }
        if (!formData.sourceOfFunds || formData.sourceOfFunds === "") {
          setLoading(false);

          newErrors.sourceOfFunds = "Source of Funds is required";
        }
        if (!formData.licenseType || formData.licenseType === "") {
          setLoading(false);

          newErrors.licenseType = "License Type is required";
        }

        if (!formData.licensenumber && !response.licenseDetails.licenseNumber) {
          setLoading(false);

          newErrors.licensenumber = "License Number is required";
        }

        if (
          !formData.sourceOfFundsCountry ||
          formData.sourceOfFundsCountry === ""
        ) {
          setLoading(false);

          newErrors.sourceOfFundsCountry =
            "Source of Funds Country is required";
        }

        if (
          !formData.countriesOfOperation ||
          formData.countriesOfOperation === ""
        ) {
          setLoading(false);
          newErrors.countriesOfOperation =
            "Countries of Operation are required";
        }
        if (!formData.residencyStatus || formData.residencyStatus === "") {
          setLoading(false);

          newErrors.residencyStatus = "Residency Status is required";
        }
        if (!formData.licenseCategory || formData.licenseCategory === "") {
          setLoading(false);

          newErrors.licenseCategory = "License Category is required";
        }
      }
    } else if (step === 5) {
      // Check the entity type before running the validation
      if (formData.entityType === "NATURAL PERSON") {
        // Perform validation for NATURAL PERSON
        if (!formData.fullname) {
          setLoading(false);

          newErrors.fullname = "Full Name is required";
        }

        if (formData.sharerescountry === "") {
          setLoading(false);

          newErrors.sharerescountry = "Country of Residence is required";
        }

        if (!formData.sharenationality) {
          setLoading(false);

          newErrors.sharenationality = "Nationality is required";
        }

        if (formData.sharedateofbirth === "") {
          setLoading(false);

          newErrors.sharedateofbirth = "Date of Birth is required";
        }

        if (formData.sharenaturalphonenumber === "") {
          setLoading(false);

          newErrors.sharenaturalphonenumber = "Phone is required";
        }

        if (!formData.sharesourceoffunds) {
          setLoading(false);

          newErrors.sharesourceoffunds = "Source of Funds is required";
        }

        if (!formData.shareoccupation) {
          setLoading(false);

          newErrors.shareoccupation = "Occupation is required";
        }

        if (formData.sharepep === "") {
          setLoading(false);

          newErrors.sharepep = "PEP is required";
        }

        // if (!formData.sharelicensetype) {
        //   newErrors.sharelicensetype = "License Type is required";
        // }
      } else if (formData.entityType === "LEGAL ENTITIES") {
        if (!formData.legalname) {
          setLoading(false);

          newErrors.legalname = "Legal Name is required";
        }

        if (formData.sharedateofincorp === "") {
          setLoading(false);

          newErrors.sharedateofincorp = "Date of Incorporation is required";
        }

        if (formData.sharecountrincorporation === "") {
          setLoading(false);

          newErrors.sharecountrincorporation =
            "Country of Incorporation is required";
        }
        if (!formData.sharelicensetype) {
          setLoading(false);

          newErrors.sharelicensetype = "License Type is required";
        }
        if (formData.sharelicensenumber === "") {
          setLoading(false);

          newErrors.sharelicensenumber = "License Number is required";
        }

        if (formData.sharebusinessactivity === "") {
          setLoading(false);

          newErrors.sharebusinessactivity = "Business Activity is required";
        }

        if (formData.shareoperationcountry === "") {
          setLoading(false);

          newErrors.shareoperationcountry =
            "Countries of Operation is required";
        }
        if (!formData.sharesourceoffunds) {
          setLoading(false);

          newErrors.sharesourceoffunds = "Source of Funds is required";
        }

        if (formData.sharecountrysourceoffunds === "") {
          setLoading(false);

          newErrors.sharecountrysourceoffunds =
            "Countries of source of funds is required";
        }
        if (formData.sharelegalphonenumber === "") {
          setLoading(false);
          newErrors.sharelegalphonenumber = "Phone is required";
        }

        // if (!formData.ubofullname) {
        //   newErrors.ubofullname = "Full Name is required";
        // }
      } else if (formData.entityType === "TRUST") {
        if (!formData.trustname) {
          setLoading(false);
          newErrors.trustname = "Trust Name is required";
        }
      }
    }

    // console.log("Validation Errors:", newErrors);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const validateDirectorShareholderFields = () => {
    const newErrors = {};

    // Validate Director fields
    if (!formData.drfirstname) {
      setLoading(false);
      newErrors.drfirstname = "Director's First Name is required";
    }
    if (!formData.drlastname) {
      setLoading(false);
      newErrors.drlastname = "Director's Last Name is required";
    }
    if (!formData.drcountryofresidence) {
      setLoading(false);

      newErrors.drcountryofresidence =
        "Director's Country of Residence is required";
    }
    if (!formData.drnationality) {
      setLoading(false);

      newErrors.drnationality = "Director's Nationality is required";
    }
    if (!formData.drdateofbirth) {
      setLoading(false);

      newErrors.drdateofbirth = "Director's Date of Birth is required";
    }
    if (!formData.drphone) {
      setLoading(false);

      newErrors.drphone = "Director's Phone number is required";
    }
    if (!formData.drcity) {
      setLoading(false);

      newErrors.drcity = "Director's City is required";
    }

    // Optionally, you can add shareholder fields here if needed in the future

    // console.log("Director Validation Errors:", newErrors);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const validateBankShareholderFields = () => {
    const newErrors = {};

    // Validate Bank Shareholder fields
    if (!formData.bankname) {
      setLoading(false);

      newErrors.bankname = "Bank Name is required";
    }
    if (formData.bankacctype === "") {
      setLoading(false);

      newErrors.bankacctype = "Account Type is required";
    }
    if (!formData.bankcurrency) {
      setLoading(false);

      newErrors.bankcurrency = "Currency is required";
    }
    if (!formData.bankaccdetails) {
      setLoading(false);

      newErrors.bankaccdetails = "Bank Account Detail is required";
    }
    if (formData.bankaccnumber === "") {
      setLoading(false);

      newErrors.bankaccnumber = "Account Number is required";
    }
    if (!formData.bankiban) {
      setLoading(false);

      newErrors.bankiban = "IBAN is required";
    }
    if (formData.bankswift === "") {
      setLoading(false);

      newErrors.bankswift = "SWIFT/BIC is required";
    }
    if (!formData.bankmodesignatory) {
      setLoading(false);

      newErrors.bankmodesignatory = "Mode of Signatory is required";
    }
    if (formData.bankinernetbanking === "") {
      setLoading(false);

      newErrors.bankinernetbanking = "Internet Banking is required";
    }
    if (!formData.banksignatories || formData.banksignatories === "") {
      setLoading(false);

      newErrors.banksignatories = "Bank Signature is required";
    }

    // console.log("Bank Shareholder Validation Errors:", newErrors);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = (response) => {
    // console.log("Current Step:", step);
    // console.log("formData.customerType:", formData.customerType);
    // console.log("formData.idType:", formData.idType);
    setLoading(true);
    // Perform validation for the current step
    const isValid = validateFields();

    if (isValid) {
      // Increment the step only if validation passes
      if (step >= 1 && step <= 3) {
        setLoading(false);

        if (step === 3) {
          // Only call uploadBackPicture if customer type is "natural"
          if (formData.customerType === "natural") {
            Promise.resolve(uploadBackPicture())
              .then(() => {
                setStep((prevStep) => prevStep + 1);
              })
              .catch((error) => {
                console.error("Error uploading back picture:", error);
                // Stay on step 3 if there's an error
              });
          } else {
            // If it's not "natural", proceed to the next step directly
            setStep((prevStep) => prevStep + 1);
          }
        } else {
          setStep((prevStep) => prevStep + 1);
        }
      }

      // Check if it's the final step (step 4) to call the APIs
      if (step === 4) {
        // Check the customer type before running the API function
        if (formData.customerType === "legal") {
          SAVE_CUSTOMER_LEGALAPIFunc(response);
        } else if (formData.customerType === "natural") {
          SAVE_CUSTOMER_INDIVIDUALAPIFunc(response);
        }
      }
    } else {
      setLoading(false);
      // console.log("Validation failed. Please correct the errors.");
    }
  };
  const handleSaveShareholder = () => {
    // console.log("Current Step:", step);
    // console.log("formData:", formData);
    // console.log("formData.entityType:", formData.entityType);
    setLoading(true);

    // Perform validation for the current step
    const isValid = validateFields();

    if (isValid) {
      // Determine which API function to call based on entity type
      switch (formData.entityType) {
        case "LEGAL ENTITIES":
          // console.log("Saving shareholder for Legal Entities...");
          SAVE_SHAREHOLDERAPIFunc();
          break;
        case "NATURAL PERSON":
          // console.log("Saving shareholder for Natural Person...");
          SAVE_SHAREHOLDER_INDAPIFunc(); // Call the function for Natural Person
          break;
        case "TRUST":
          // console.log("Saving shareholder for Trust...");
          SAVE_SHAREHOLDER_TRUSTAPIFunc(); // Call the function for Trust
          break;
        default:
          console.error("Unknown entity type");
      }
    } else {
      // console.log("Validation failed. Please correct the errors.");
    }
  };
  const handleDirectors = () => {
    setLoading(true);
    // Perform validation for the current step
    const isValid = validateDirectorShareholderFields();

    if (isValid) {
      SAVE_DIRECTOR_INDAPIFunc();
    }
  };
  const handleBankSave = () => {
    // console.log("Current Step:", step);
    // console.log("formData:", formData);
    // console.log("formData.entityType:", formData.entityType);
    setLoading(true);

    // Perform validation for the current step
    const isValid = validateBankShareholderFields();

    if (isValid) {
      SAVE_BankAPIFunc();
    }
  };
  const handleUBO = () => {
    // console.log("Current Step:", step);
    // console.log("formData:", formData);
    // console.log("formData.entityType:", formData.entityType);

    // Perform validation for the current step
    const isValid = validateFields();

    if (isValid) {
      // Determine which API function to call based on entity type
    } else {
      // console.log("Validation failed. Please correct the errors.");
    }
  };
  const handleComplete = () => {
    // setLoading(true);
    // Show a success message
    toast.success("Thank you for completing the steps!");

    // Navigate to the verification page after showing the message
    setTimeout(() => {
      setLoading(false);
      navigate("/VerificationPage");
    }, 2000); // Delay navigation to allow the message to be shown
  };

  // const handlePreviousStep = () => {
  //   if (step > 1) setStep(step - 1);
  // };
  const handlePreviousStep = () => {
    // Reset input states if navigating to a previous step
    if (step === 3) {
      resetInputStates();
      resetImageStates();
      // Clear any uploaded files if going back from step 3
    }
    setStep((prevStep) => prevStep - 1); // Move to the previous step
  };
  const formatDate = (dateString) => {
    if (!dateString) return ""; // Handle null or undefined values

    // Handle DD-MM-YYYY format (hyphen-separated)
    if (/^\d{2}-\d{2}-\d{4}$/.test(dateString)) {
      const [day, month, year] = dateString.split("-");
      return `${day}/${month}/${year}`; // Convert to DD/MM/YYYY
    }

    // Handle DD/MM/YYYY format (slash-separated)
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateString)) {
      return dateString; // Already in DD/MM/YYYY
    }

    // Handle ISO date string (YYYY-MM-DD format)
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
      const [year, month, day] = dateString.split("-");
      return `${day}/${month}/${year}`; // Convert to DD/MM/YYYY
    }

    // Manually parse date string to handle formats like DD/MM/YYYY or DD-MM-YYYY
    const dateParts = dateString.match(/(\d+)/g); // Extract numerical parts
    if (dateParts && dateParts.length >= 3) {
      const year = dateParts[0].length === 4 ? dateParts[0] : dateParts[2]; // Handle cases where year is 4 digits
      const month = dateParts[1].padStart(2, "0");
      const day =
        dateParts[0].length === 4
          ? dateParts[2].padStart(2, "0")
          : dateParts[0].padStart(2, "0");

      // Create a new Date object but use local time (no UTC)
      const formattedDate = new Date(`${year}-${month}-${day}T00:00:00`); // Local time
      const finalDay = String(formattedDate.getDate()).padStart(2, "0");
      const finalMonth = String(formattedDate.getMonth() + 1).padStart(2, "0");
      const finalYear = formattedDate.getFullYear();

      return `${finalDay}/${finalMonth}/${finalYear}`; // Return in DD/MM/YYYY format
    }

    console.error("Invalid date format:", dateString);
    return ""; // Return empty string for invalid dates
  };

  const convertToDateInputFormat = (dateString) => {
    const [day, month, year] = dateString.split("/"); // Split the date by "/"
    return `${year}-${month}-${day}`; // Return in yyyy-MM-dd format
  };
  const handleInputChange = (e) => {
    const { name, value, files, type } = e.target;

    if (type === "file" && files.length > 0) {
      // Handle file inputs
      setFormData((prevFormData) => ({
        ...prevFormData,
        [name]: files[0], // Store the file object
      }));
    } else if (type === "select-one") {
      // Handle select inputs
      const selectedOption = e.target.options[e.target.selectedIndex];
      const selectedName = selectedOption ? selectedOption.text : "";
      const idTypeName = selectedOption.getAttribute("data-id-type"); // Get IDType from data attribute

      setFormData((prevFormData) => ({
        ...prevFormData,
        [name]: value, // Store the selected dropdown ID (ROW_ID)
        [`${name}Name`]: selectedName, // Store the selected dropdown name (IDType name)
        [`${name}Type`]: idTypeName, // Store the IDType name
      }));
    } else {
      // Handle text inputs and other input types
      setFormData((prevFormData) => ({
        ...prevFormData,
        [name]: value, // Store the text value
      }));
    }
  };

  const resetInputStates = () => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      idFrontStep3: null,
      idBackStep3: null,
      passportFrontStep3: null,
      // Add any other fields you want to reset
    }));
  };

  // Update state on step change
  const handleStepChange = (newStep) => {
    // Reset input states if navigating to a previous step
    if (newStep < step) {
      resetInputStates();
    }
    setStep(newStep); // Update the current step
  };

  const handleCheckboxInputChange = (e) => {
    const { name, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? (checked ? 1 : 0) : e.target.value, // Convert true/false to 1/0 for checkboxes
    });
  };

  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const SAVE_CUSTOMER_LEGALAPIFunc = async (email) => {
    console.log(
      "Issue Date:",
      formData.issueDate,
      response?.DateOfIssue?.content
    );
    console.log("Issue Date:", response?.DateOfIssue?.content);
    // console.log(
    //   "Expiry Date:",
    //   formData.expiryDate,
    //   response?.DateOfExpiration?.content
    // );

    // const CompanyCode = companyDetails.companyCode;
    // const UserName = companyDetails.userlogin;
    // const Password = companyDetails.userpwd;
    const body = {
      CUSTOMER_GID_L: authUser.ROW_ID_GID,
      COMPANY_GID_L: authUser.companyGid,
      AGENT_GID_L: authUser.agenGid,
      CS_CORE_SYS_ID: csCoreSysID,
      CS_LEGAL_NAME: (
        formData.legalName ||
        response?.licenseDetails?.tradeName ||
        response?.tradeInfo?.tradeName ||
        ""
      ).replace(/[^a-zA-Z0-9\s]/g, ""),
      CS_DATE_OF_INC: dateFormat(formData.incorporationDate),
      CS_CNTRY_OF_INC: formData.countryIncorporation,
      CS_LICENSE_TYPE: formData.licenseType,
      CS_ID_NUMBER:
        formData.licensenumber || response?.licenseDetails?.licenseNumber,
      CS_ISSUE_DATE:
        formData.issueDate || dateFormat(response?.licenseDetails?.issueDate),
      CS_EXPIRY_DATE:
        formData.expiryDate || dateFormat(response?.licenseDetails?.expiryDate),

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
      CS_OTHER_DETAILS: formData.licensingAuthorityDetails,
      CS_CNTRY_OF_SOF: formData.sourceOfFundsCountry,
      CS_RESIDENCY_STATUS: formData.residencyStatus,
      CS_LICENSE_CATEGORY: formData.licenseCategory,
      CS_JURISDICTION: formData.jurisdiction,
    };
    // console.log(body);

    try {
      setLoading(true); // Show loader before making the API call
      await SAVE_CUSTOMER_LEGAL_IIAPI(
        body,
        SAVE_CUSTOMER_LEGALAPIResponseHandler
      );
    } catch (error) {
      setLoading(false);
      console.error("Error @:", error);
      toast.error(error);
    } finally {
      setLoading(false); // Hide loader once the API call is complete
    }
  };

  const SAVE_CUSTOMER_LEGALAPIResponseHandler = (res) => {
    // console.log("SAVE_CUSTOMER_LEGALAPIResponseHandler", res);
    // console.log("SAVE_CUSTOMER_LEGALAPIResponseHandler", res?.responseBody);
    // console.log(
    //   "SAVE_CUSTOMER_LEGALAPIResponseHandler",
    //   res?.responseBody?.children?.[0]
    // );
    // console.log(
    //   "SAVE_CUSTOMER_LEGALAPIResponseHandler",
    //   res?.responseBody?.children?.[2]
    // );

    // Safely access response body and its children using optional chaining
    const ErrorMsg = res?.responseBody?.children?.[0]; // Access the first child for the error message
    const IsErrorMessage = res?.responseBody?.children?.[1]; // Access the second child for error status
    const SuccessData = res?.responseBody?.children?.[2]; // Access the third child for success data

    // Log the error message and status values
    // console.log("Error Message:", ErrorMsg);
    // console.log("Error IsErrorMessage:", IsErrorMessage);
    // console.log("Error IsErrorMessage value:", IsErrorMessage?.value);
    // console.log("Error SuccessData value:", SuccessData?.value);

    setLoading(false);

    // Check if IsErrorMessage value is 'true' as a string
    if (IsErrorMessage?.value === "true") {
      // If there is an error, show the error message
      toast.error(SuccessData?.value || "An error occurred!");
    } else if (SuccessData?.value) {
      // If there is no error and we have a success value, proceed with the next step
      setStep((prevStep) => prevStep + 1);
      toast.success(SuccessData.value);
      // console.log("Success Data:", SuccessData.value);
    } else {
      // If the response is unexpected, show a generic error message
      toast.error(SuccessData.value);
    }
  };

  const SAVE_CUSTOMER_INDIVIDUALAPIFunc = async () => {
    console.log("@NATURALCUSTOMER OCR DATA");
    console.log(response);
    console.log("@@CompanyCode:", companyDetails);

    // Safely log the date of birth content from response
    // console.log("formData.dateOfBirth:", response?.DateOfBirth?.content);

    // Safely access properties in the response with fallback to formData
    // const CompanyCode = companyDetails.companyCode;
    // const UserName = companyDetails.userlogin;
    // const Password = companyDetails.userpwd;

    // Construct the body of the request
    const body = {
      CUSTOMER_GID_L: authUser.ROW_ID_GID,
      COMPANY_GID_L: authUser.companyGid,
      AGENT_GID_L: authUser.agenGid,
      CS_CORE_SYS_ID: csCoreSysID,
      CS_FIRST_NAME: formData.firstName,
      CS_LAST_NAME: formData.lastName,
      CS_DATE_OF_BIRTH: dateFormat(formData.dateOfBirth),
      CS_CNTRY_OF_NAT: formData.nationality,
      CS_ID_TYPE: formData.idType,
      CS_ID_NUMBER: formData.idNumber.replace(/-/g, ""),
      CS_ISSUE_DATE: formData.issueDate,

      CS_EXPIRY_DATE: formData.expiryDate,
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
      CS_CNTRY_OF_DUAL_NATIONALITY: formData.dualnationality,
      CS_PROFESSION: formData.profession,
    };

    try {
      setLoading(true);
      // Call the API with the constructed body and handle the response
      await SAVE_CUSTOMER_INDIVIDUAL_IIAPI(
        body,
        SAVE_CUSTOMER_INDIVIDUALAPIResponseHandler
      );
    } catch (error) {
      console.error("Error @:", error);
      toast.error(error);
    } finally {
      setLoading(false); // Hide loader once the API call is complete
    }
  };

  // Response handler for SAVE_CUSTOMER_INDIVIDUALAPI
  const SAVE_CUSTOMER_INDIVIDUALAPIResponseHandler = (res) => {
    // console.log("SAVE_CUSTOMER_INDIVIDUALAPIResponseHandler:", res);
    console.log(
      "SAVE_CUSTOMER_INDIVIDUALAPIResponseHandler:",
      res?.responseBody
    );

    // Safely access response body and its children using optional chaining
    const responseBody = res?.responseBody;

    // Check if responseBody is defined
    if (!responseBody) {
      console.error("Response body is undefined:", res);
      toast.error("An unexpected error occurred. Please try again.");
      return; // Exit the function if responseBody is not valid
    }

    const ErrorMsg = responseBody.children?.[0]; // Access the first child for the error message
    const IsErrorMessage = responseBody.children?.[1]; // Access the second child for additional info
    const ErrorMsg1 = responseBody.children?.[2]; // Access the third child for additional info

    // Log the error message values
    // console.log("Error Message:", ErrorMsg);
    // console.log("Error IsErrorMessage:", IsErrorMessage);
    // console.log("Error IsErrorMessage value:", IsErrorMessage?.value);

    // console.log("Additional Error Info:", ErrorMsg1);
    // setLoading(false);

    // If the error message value is true, show error and stop further execution
    if (IsErrorMessage?.value === true) {
      setLoading(false);
      toast.error(ErrorMsg1?.value || "An error occurred");
      return; // Exit early to prevent moving to the next step
    }

    // Process success response
    const data = responseBody.children?.[2]; // Assuming this contains the success data
    const data1 = responseBody.children?.[1]; // Assuming this contains the success data
    // console.log("@data1", data1);
    // console.log("@data", data);
    // console.log("@data1 value type:", typeof data1?.value); // Log the type of data1 value
    // console.log("@data1 value:", data1?.value); // Log the actual value of data1

    // Check if the data1 value is not true (strict boolean check)
    if (data1?.value !== "true") {
      setLoading(false);
      setStep((prevStep) => prevStep + 1); // Move to the next step
      // console.log("Running function for front image upload");

      // Perform the front image upload
      // uploadFrontPicture();

      // Check if the ID type is "Emirates ID" and perform the back image upload if true
      // if (formData.idTypeName === "Emirates ID") {
      //   uploadBackPicture();
      // }

      // console.log("API response data:", data.value);
    } else {
      setLoading(false);
      // Handle the case where the expected data is not present in the API response
      toast.error(data?.value || "No data returned from API response.");
    }
  };

  ////////cleared forms det//////
  const clearPersonalInformationFields = () => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      profession: "",
      nationality: "",
      address: "",
      countryOfBirth: "",
      occupation: "",
      sourceOfWealth: "",
      pep: "",
      city: "",
      alias: "",
      issueDate: "",
      expiryDate: "",
      sourceOfFunds: "",
      residencyStatus: "",
    }));
  };

  const clearShareholderFields = () => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      legalName: "",
      businessActivity: "",
      incorporationDate: "",
      countryIncorporation: "",
      licenseType: "",
      licenseNumber: "",
      registeredOfficeAddress: "",
      sourceOfFundsCountry: "",
      managementCompany: "",
      countriesOfOperation: "",
      jurisdiction: 0,
      trn: "",
      licenseCategory: 0,
      licensingAuthorityDetails: "",
      addressExpiryDate: "",
      fullname: "",
      trustname: "",
      legalname: "",
      sharetype: 0,
      idExpiryDate: "",
      idPlaceOfIssue: "",
      sharerescountry: "",
      sharenationality: "",
      sharedateofbirth: "",
      sharenaturalphonenumber: "",
      sharephonenumber: "",
      sharelegalphonenumber: "",
      shareotherdetails: "",
      sharesourceoffunds: 0,
      shareoccupation: 0,
      sharenaturalpercentage: "",
      sharepep: "",
      sharedateofincorp: "",
      sharecountrincorporation: "",
      sharelicensetype: 0,
      sharissuedate: "",
      shareexpirydate: "",
      sharemail: "",
      shareregisteredofficeaddress: "",
      sharelegalpercentage: "",
      shType: "",
      sharelicensenumber: "",
      sharebusinessactivity: "",
      shareoperationcountry: "",
      sharecountrysourceoffunds: "",
    }));
  };

  const clearDirectorFields = () => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      drfirstname: "",
      drlastname: "",
      drcountryofresidence: "",
      drnationality: "",
      drdateofbirth: "",
      drphone: "",
      drplaceofbirth: "",
      dremail: "",
      draddress: "",
      drcity: "",
      droccupation: 0,
      drpep: "",
      drisdirector: "",
      drisrepresent: "",
      drdualnationality: "",
      dridtype: 0,
      dridnumber: "",
      dridexpirydate: "",
      dridplaceofissue: "",
    }));
  };

  const clearBankFields = () => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      bankname: "",
      bankacctype: "",
      bankcurrency: "",
      bankaccnumber: "",
      bankiban: "",
      bankswift: "",
      bankmodesignatory: 0,
      bankinernetbanking: "",
      banksignatories: 0,
    }));
  };

  const clearUBOFields = () => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      ubofullname: "",
      ubocountryOfResidence: "",
      ubonationality: "",
      ubodateOfBirth: "",
      ubocustomerPhone: "",
      uboplaceOfBirth: "",
      ubocustomerEmail: "",
      uboaddress: "",
      ubosourceOfFunds: 0,
      ubosourceofwealth: 0,
      uboexpectedincome: "",
      ubooccupation: 0,
      ubopep: "",
      uboshareholding: "",
      uboisCEOManager: "",
      uboisRepresentative: "",
      ubodualNationality: "",
      ubopercentage: "",
      uboidType: 0,
      uboidNumber: "",
      uboidExpiryDate: "",
      uboidPlaceOfIssue: "",
    }));
  };

  const clearFileFields = () => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      files: null,
      idFront: null,
      idBack: null,
      selfie: null,
    }));
  };

  const clearAllFields = () => {
    setFormData({
      companyName: "",
      customerType: "natural",
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      idType: 0,
      idNumber: "",
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      profession: "",
      nationality: "",
      address: "",
      countryOfBirth: "",
      occupation: "",
      sourceOfWealth: "",
      pep: "",
      city: "",
      alias: "",
      issueDate: "",
      expiryDate: "",
      sourceOfFunds: "",
      residencyStatus: "",
      legalName: "",
      businessActivity: "",
      incorporationDate: "",
      countryIncorporation: "",
      licenseType: "",
      licenseNumber: "",
      registeredOfficeAddress: "",
      sourceOfFundsCountry: "",
      managementCompany: "",
      countriesOfOperation: "",
      jurisdiction: 0,
      trn: "",
      licenseCategory: 0,
      licensingAuthorityDetails: "",
      addressExpiryDate: "",
      fullname: "",
      trustname: "",
      legalname: "",
      idPlaceOfIssue: "",
      sharetype: 0,
      sharerescountry: "",
      sharenationality: "",
      sharedateofbirth: "",
      shareaddress: "",
      shareemail: "",
      shareplaceofbirth: "",
      sharedexpectedincome: "",

      sharissuedate: "",
      shareexpirydate: "",
      sharemail: "",
      shareregisteredofficeaddress: "",
      sharelegalpercentage: "",
      shType: "",
      sharelicensenumber: "",
      sharebusinessactivity: "",
      shareoperationcountry: "",
      sharecountrysourceoffunds: "",
      drfirstname: "",
      drlastname: "",
      drcountryofresidence: "",
      drnationality: "",
      drdateofbirth: "",
      drphone: "",
      drplaceofbirth: "",
      dremail: "",
      draddress: "",
      drcity: "",
      droccupation: 0,
      drpep: "",
      drisdirector: "",
      drisrepresent: "",
      drdualnationality: "",
      dridtype: 0,
      dridnumber: "",
      dridexpirydate: "",
      dridplaceofissue: "",
      bankname: "",
      bankacctype: "",
      bankcurrency: "",
      bankaccnumber: "",
      bankiban: "",
      bankswift: "",
      bankmodesignatory: 0,
      bankinernetbanking: "",
      banksignatories: 0,
      ubofullname: "",
      ubocountryOfResidence: "",
      ubonationality: "",
      ubodateOfBirth: "",
      ubocustomerPhone: "",
      uboplaceOfBirth: "",
      ubocustomerEmail: "",
      uboaddress: "",
      ubosourceOfFunds: 0,
      ubosourceofwealth: 0,
      uboexpectedincome: "",
      ubooccupation: 0,
      ubopep: "",
      uboshareholding: "",
      uboisCEOManager: "",
      uboisRepresentative: "",
      ubodualNationality: "",
      ubopercentage: "",
      uboidType: 0,
      uboidNumber: "",
      uboidExpiryDate: "",
      uboidPlaceOfIssue: "",
      sharedualnationality: "",
      sharenaturalphonenumber: "",
      sharephonenumber: "",
      sharelegalphonenumber: "",
      shareotherdetails: "",
      sharesourceoffunds: 0,
      shareoccupation: 0,
      sharenaturalpercentage: "",
      sharepep: "",
      sharedateofincorp: "",
      sharecountrincorporation: "",
      sharelicensetype: 0,
      isDualNationality: false,
      files: null,
      idFront: null,
      idBack: null,
      selfie: null,
    });
  };

  ////////////////LEGAL SHAREHOLDER CALL////////////

  const SAVE_SHAREHOLDERAPIFunc = async (email) => {
    const CompanyCode = companyDetails.companyCode;
    const UserName = companyDetails.userlogin;
    const Password = companyDetails.userpwd;
    const body = {
      CompanyCode,
      UserName,
      Password,
      CS_CORE_SYS_ID: csCoreSysID,
      SH_Date_of_INC: dateFormat(formData.sharedateofincorp),
      SH_Name: formData.legalname,
      SH_INC_Country: formData.sharecountrincorporation,
      SH_TYPE: formData.sharetype,
      SH_LICENSE_TYPE: formData.sharelicensetype,
      SH_LICENSE_NUMBER: formData.sharelicensenumber,
      SH_ISSUE_DATE: dateFormat(formData.sharissuedate),
      SH_EXPIRY_DATE: dateFormat(formData.shareexpirydate),
      SH_SOF: formData.sharesourceoffunds,
      SH_EMAIL: formData.sharemail,
      SH_PHONE: formData.sharelegalphonenumber,
      SH_OFFICE_ADDRESS: formData.shareregisteredofficeaddress,
      SH_PERCENTAGE: formData.sharelegalpercentage,
      SH_BS_ACTICITY: formData.sharebusinessactivity,
      SH_OP_CNTRY: formData.shareoperationcountry,
      SH_OTHER_DETAILS: formData.shareotherdetails,
      SH_CNTRY_OF_SOF: formData.sharecountrysourceoffunds,
      UBO_Name: formData.ubofullname,
      UBO_Nat_Country: formData.ubonationality,
      UBO_RES_Country: formData.ubocountryOfResidence,
      UBO_Occupation: formData.ubooccupation,
      UBO_SOF: formData.ubosourceOfFunds,
      UBO_SOW: formData.ubosourceofwealth,
      UBO_ID_TypeID: formData.uboidType,
      UBO_ID_Number: formData.uboidNumber,
      UBO_ID_PlaceOfIssue: formData.uboidPlaceOfIssue,
      UBO_ID_ExpiryDate: dateFormat(formData.uboidExpiryDate),
      UBO_DateofBirth: dateFormat(formData.ubodateOfBirth),
      UBO_Address: formData.uboaddress,
      UBO_Email: formData.ubocustomerEmail,
      UBO_Phone: formData.ubocustomerPhone,
      UBO_Place_Birth: formData.uboplaceOfBirth,
      UBO_Pep: formData.ubopep,
      UBO_Expected_Income_Annual: formData.uboexpectedincome,
      UBO_Share_Percentage: formData.uboshareholding,
    };

    try {
      await SAVE_SHAREHOLDERAPI(body, SAVE_SHAREHOLDERAPIResponseHandler);
    } catch (error) {
      console.error("Error @:", error);
      throw error;
    }
  };

  const SAVE_SHAREHOLDERAPIResponseHandler = (res) => {
    // console.log("SAVE_SHAREHOLDERAPIResponseHandler", res);
    // console.log("SAVE_SHAREHOLDERAPIResponseHandler", res.responseBody);
    // console.log(
    //   "SAVE_SHAREHOLDERAPIResponseHandler",
    //   res.responseBody.children[0]
    // );
    // console.log(
    //   "SAVE_SHAREHOLDERAPIResponseHandler",
    //   res.responseBody.children[2]
    // );

    const ErrorMsg = res.responseBody.children[0];
    const ErrorMsg1 = res.responseBody.children[2];

    if (ErrorMsg.value !== "2") {
      setLoading(false);
      toast.error(ErrorMsg1.value);
      // handleUpload();
    } else {
      const data = res.responseBody.children[2];
      if (data?.value) {
        setLoading(false);
        toast.success(ErrorMsg1.value);
        // console.log(data.value);
        clearShareholderFields();
        clearUBOFields();
      } else {
        setLoading(false);
        toast.error("Something went wrong!!");
      }
    }
  };
  ////////////////NATURAL PERSON SHAREHOLDER CALL////////////
  const SAVE_SHAREHOLDER_INDAPIFunc = async (email) => {
    const CompanyCode = companyDetails.companyCode;
    const UserName = companyDetails.userlogin;
    const Password = companyDetails.userpwd;
    const ClientName = companyDetails.companyName;
    const body = {
      CompanyCode,
      UserName,
      Password,
      CS_CORE_SYS_ID: csCoreSysID,
      SH_Name: formData.fullname,
      SH_Nat_Country: formData.sharenationality,
      SH_RES_Country: formData.sharerescountry,
      SH_SOF: formData.sharesourceoffunds,
      SH_SOW: formData.sharesourceofwealth,
      SH_Occupation: formData.shareoccupation,
      SH_ID_TypeID: formData.idType,
      SH_ID_Number: formData.Number,
      SH_ID_PlaceOfIssue: formData.idPlaceOfIssue,
      SH_ID_ExpiryDate: dateFormat(formData.idExpiryDate),
      SH_DateofBirth: dateFormat(formData.sharedateofbirth),
      SH_Address: formData.shareaddress,
      SH_Email: formData.shareemail,
      SH_Phone: formData.sharenaturalphonenumber,
      SH_Place_Birth: formData.shareplaceofbirth,
      SH_Expected_Annual_Income: formData.sharedexpectedincome,
      SH_Pep: formData.sharepep,
      SH_Percentage: formData.sharenaturalpercentage,
      SH_DUAL_NATIONALITY: formData.sharedualnationality,
    };

    try {
      await SAVE_SHAREHOLDER_INDAPI(
        body,
        SAVE_SHAREHOLDER_INDAPIResponseHandler
      );
    } catch (error) {
      console.error("Error @:", error);
      throw error;
    }
  };

  const SAVE_SHAREHOLDER_INDAPIResponseHandler = (res) => {
    // console.log("SAVE_SHAREHOLDER_INDAPIResponseHandler", res);
    // console.log("SAVE_SHAREHOLDER_INDAPIResponseHandler", res.responseBody);
    // console.log(
    //   "SAVE_SHAREHOLDER_INDAPIResponseHandler",
    //   res.responseBody.children[0]
    // );
    // console.log(
    //   "SAVE_SHAREHOLDER_INDAPIResponseHandler",
    //   res.responseBody.children[2]
    // );

    const ErrorMsg = res.responseBody.children[0];
    const IsErrorMessage = res.responseBody.children[1];
    const ErrorMsg1 = res.responseBody.children[2];

    if (IsErrorMessage.value !== "false") {
      setLoading(false);
      toast.error(ErrorMsg1.value);
      // handleUpload();
    } else {
      const data = res.responseBody.children[2];
      if (data?.value) {
        setLoading(false);
        toast.success(ErrorMsg1.value);
        // console.log(data.value);
        clearShareholderFields();
        clearUBOFields();
      } else {
        setLoading(false);
        toast.error("Something went wrong!!");
      }
    }
  };
  ////////////////TRUST PERSON SHAREHOLDER API CALL////////////
  const SAVE_SHAREHOLDER_TRUSTAPIFunc = async (email) => {
    const CompanyCode = companyDetails.companyCode;
    const UserName = companyDetails.userlogin;
    const Password = companyDetails.userpwd;
    const body = {
      CompanyCode,
      UserName,
      Password,
      CS_CORE_SYS_ID: csCoreSysID,
      SH_Name: formData.trustname,
      SH_Trust_Registered: formData.shtrustregistered,
      SH_Trust_TypeID: formData.shtrusttypeid,
      SH_Jurisdiction_Of_Law: formData.shjurisdictionoflaw,
      SH_Address: formData.shtrustregisteredaddress,
      SH_PERCENTAGE: formData.trustpercentage,
      SH_Trustee_Name: formData.shnameoftrustee,
      SH_Trustee_Type: formData.shtrusteetype,
    };

    try {
      await SAVE_SHAREHOLDER_TRUSTAPI(
        body,
        SAVE_SHAREHOLDER_TRUSTAPIResponseHandler
      );
    } catch (error) {
      console.error("Error @:", error);
      throw error;
    }
  };

  const SAVE_SHAREHOLDER_TRUSTAPIResponseHandler = (res) => {
    // console.log("SAVE_SHAREHOLDER_TRUSTAPIResponseHandler", res);
    // console.log("SAVE_SHAREHOLDER_TRUSTAPIResponseHandler", res.responseBody);
    // console.log(
    //   "SAVE_SHAREHOLDER_TRUSTAPIResponseHandler",
    //   res.responseBody.children[0]
    // );
    // console.log(
    //   "SAVE_SHAREHOLDER_TRUSTAPIResponseHandler",
    //   res.responseBody.children[2]
    // );

    const ErrorMsg = res.responseBody.children[0];
    const IsErrorMessage = res.responseBody.children[1];
    const ErrorMsg1 = res.responseBody.children[2];

    if (IsErrorMessage.value !== "false") {
      setLoading(false);
      toast.error(ErrorMsg1.value);
    } else {
      const data = res.responseBody.children[2];
      if (data?.value) {
        setLoading(false);
        toast.success(ErrorMsg1.value);
        // console.log(data.value);
        clearShareholderFields();
      } else {
        setLoading(false);
        toast.error("Something went wrong!!");
      }
    }
  };
  ////////////////*******END*****////////////

  ////////////////DIRECTOR API CALL////////////

  const SAVE_DIRECTOR_INDAPIFunc = async (email) => {
    const CompanyCode = companyDetails.companyCode;
    const UserName = companyDetails.userlogin;
    const Password = companyDetails.userpwd;
    const body = {
      CompanyCode,
      UserName,
      Password,
      CS_CORE_SYS_ID: csCoreSysID,
      RP_Name_First: formData.drfirstname,
      RP_Name_Last: formData.drlastname,
      RP_Nat_CountryID: formData.drnationality,
      RP_RES_CountryID: formData.drcountryofresidence,
      RP_Occupation: formData.droccupation,
      RP_ID_TypeID: formData.dridtype,
      RP_ID_Number: formData.dridnumber,
      RP_ID_PlaceOfIssue: formData.dridplaceofissue,
      RP_ID_ExpiryDate: dateFormat(formData.dridexpirydate),
      RP_DateofBirth: dateFormat(formData.drdateofbirth),
      RP_Address: formData.draddress,
      RP_Email: formData.dremail,
      RP_Phone: formData.drphone,
      RP_Place_Birth: formData.drplaceofbirth,
      RP_City: formData.drcity,

      RP_Pep: formData.drpep,
      RP_isRep: formData.drisrepresent,

      RP_isDirector: formData.drisdirector,
      RP_DUAL_NATIONALITY: formData.drdualnationality,
    };

    try {
      await SAVE_DIRECTOR_INDAPI(body, SAVE_DIRECTOR_INDAPIResponseHandler);
    } catch (error) {
      console.error("Error @:", error);
      throw error;
    }
  };

  const SAVE_DIRECTOR_INDAPIResponseHandler = (res) => {
    // console.log("SAVEs

    const ErrorMsg = res.responseBody.children[0];
    const IsErrorMessage = res.responseBody.children[1];
    const ErrorMsg1 = res.responseBody.children[2];

    if (IsErrorMessage.value !== "false") {
      setLoading(false);
      toast.error(ErrorMsg1.value);
      // handleUpload();
    } else {
      const data = res.responseBody.children[2];
      if (data?.value) {
        setLoading(false);
        toast.success(ErrorMsg1.value);
        clearDirectorFields();
        // console.log(data.value);
      } else {
        setLoading(false);
        toast.error("Something went wrong!!");
      }
    }
  };
  ////////////////BANK DETAILS API CALL////////////
  const SAVE_BankAPIFunc = async (email) => {
    const CompanyCode = companyDetails.companyCode;
    const UserName = companyDetails.userlogin;
    const Password = companyDetails.userpwd;
    const body = {
      CompanyCode,
      UserName,
      Password,
      CS_CORE_SYS_ID: csCoreSysID,
      Bank_Name: formData.bankname,
      Bank_Acc_Type: formData.bankacctype,
      Bank_Currency: formData.bankcurrency,
      Bank_Acc_Details: formData.bankaccdetails,
      Bank_Acc_Number: formData.bankaccnumber,
      Bank_Iban: formData.bankiban,
      Bank_Swift: formData.bankswift,
      Bank_Mode_Signatory: formData.bankmodesignatory,
      Bank_Inernet_banking: formData.bankinernetbanking,
      Bank_Signatories: formData.banksignatories,
    };

    try {
      await SAVE_BankAPI(body, SAVE_BankAPIResponseHandler);
    } catch (error) {
      console.error("Error @:", error);
      throw error;
    }
  };

  const SAVE_BankAPIResponseHandler = (res) => {
    // console.log("SAVE_BankAPIResponseHandler", res);
    // console.log("SAVE_BankAPIResponseHandler", res.responseBody);
    // console.log("SAVE_BankAPIResponseHandler", res.responseBody.children[0]);
    // console.log("SAVE_BankAPIResponseHandler", res.responseBody.children[2]);

    const ErrorMsg = res.responseBody.children[0];
    const IsErrorMessage = res.responseBody.children[1];
    const ErrorMsg1 = res.responseBody.children[2];

    if (ErrorMsg.value !== "2") {
      setLoading(false);
      toast.error(ErrorMsg1.value);
      // handleUpload();
    } else {
      const data = res.responseBody.children[2];
      if (data?.value) {
        setLoading(false);
        toast.success(ErrorMsg1.value);
        clearBankFields();
        // console.log(data.value);
      } else {
        setLoading(false);
        toast.error("Something went wrong!!");
      }
    }
  };

  ////////////////*******END*****////////////
  const resetImageStates = () => {
    setSelectedIDFrontImageBase64(null);
    setSelectedIDFrontCroppedImage(null);
    setSelectedPDFFile(null);
    setSelectedIDFrontImage(null);
    setSelectedIDFrontImageURL(null);
    setSelectedIDBackImage(null);
    setSelectedIDBackImageURL(null);
    setErrors({});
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
      SAVE_CUSTOMER_LEGALAPIFunc(response);
    } else if (formData.customerType === "natural") {
      SAVE_CUSTOMER_INDIVIDUALAPIFunc(response);
    } else {
      // Handle invalid customer type
      console.error("Invalid customer type selected");
    }
  };
  const uaeStatesList = [
    { code: "AB", name: "Abu Dhabi" },
    { code: "DU", name: "Dubai" },
    { code: "SH", name: "Sharjah" },
    { code: "AJ", name: "Ajman" },
    { code: "FU", name: "Fujairah" },
    { code: "RA", name: "Ras Al Khaimah" },
    { code: "UM", name: "Umm Al-Quwain" },
    // { code: "AD", name: "Al Ain" },
  ];
  const getLastDateOfCurrentMonth = () => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth() + 1, 0)
      .toISOString()
      .split("T")[0];
  };
  return (
    <div className="Main-wrapper" style={{ padding: "20px" }}>
      <div className="company-info-container">
        {loading && <LoadingSpinner />}
        <div className="company-header">
          <img
            src={
              companyDetails?.companyLogo ||
              require("../../assets/images/clogo.png")
            }
            alt="Company Logo"
            className="company-logo"
          />
          <h2 className="company-name">
            {companyDetails?.companyName || "Company Name"}
          </h2>
        </div>
        <div className="getingstarted-header">
          <h2 className="getingstarted-name">Get Started</h2>
          <p className="getingstarted-text">
            Onboard Now In Five Easy Steps Fill Required Information step by
            step and submit.
          </p>
        </div>
        <div className="steps-container">
          <div className="progress-indicator">
            <div className={`step-circle ${step >= 1 ? "active" : ""}`}>1</div>
            <div className={`step-line ${step >= 2 ? "active" : ""}`}></div>

            <div className={`step-circle ${step >= 2 ? "active" : ""}`}>2</div>
            <div className={`step-line ${step >= 3 ? "active" : ""}`}></div>

            <div className={`step-circle ${step >= 3 ? "active" : ""}`}>3</div>
            <div className={`step-line ${step >= 4 ? "active" : ""}`}></div>

            <div className={`step-circle ${step >= 4 ? "active" : ""}`}>4</div>
            <div className={`step-line ${step >= 5 ? "active" : ""}`}></div>

            <div className={`step-circle ${step >= 5 ? "active" : ""}`}>5</div>
          </div>

          {step === 1 && (
            // <div className="step">
            //   <h3>Customer Type?</h3>
            //   {/* Customer Type Selection */}
            //   <label htmlFor="customerType">
            //     Please Select the Customer type which you want.
            //   </label>
            //   <div className="customer-type-toggle">
            //     <input
            //       type="radio"
            //       id="natural"
            //       name="customerType"
            //       value="natural"
            //       checked={formData.customerType === "natural"}
            //       onChange={handleInputChange}
            //       className="radio-input"
            //     />
            //     <label htmlFor="natural" className="toggle-option">
            //       <img
            //         src={
            //           formData.customerType === "natural"
            //             ? require("../../assets/images/selectednatural.png")
            //             : require("../../assets/images/unselectednatural.png")
            //         }
            //         alt="Natural Person"
            //         className="toggle-image"
            //       />
            //     </label>

            //     <input
            //       type="radio"
            //       id="legal"
            //       name="customerType"
            //       value="legal"
            //       checked={formData.customerType === "legal"}
            //       onChange={handleInputChange}
            //       className="radio-input"
            //     />
            //     <label htmlFor="legal" className="toggle-option">
            //       <img
            //         src={
            //           formData.customerType === "legal"
            //             ? require("../../assets/images/selectedlegal.png")
            //             : require("../../assets/images/unselectedlegal.png")
            //         }
            //         alt="Legal Entities"
            //         className="toggle-image"
            //       />
            //     </label>
            //   </div>

            //   {errors.customerType && (
            //     <p style={{ color: "red" }}>{errors.customerType}</p>
            //   )}
            // </div>
            <Step1
              formData={formData}
              errors={errors}
              handleInputChange={handleInputChange}
            />
          )}

          {step === 2 && (
            // <div className="step">
            //   {formData.customerType === "legal" && (
            //     <div className="row">
            //       <h3>Select UAE State</h3>
            //       <label htmlFor="uaeState">Please select the UAE state</label>
            //       <select
            //         id="uaeState"
            //         name="uaeState"
            //         value={formData.uaeState}
            //         onChange={handleInputChange}
            //         required
            //       >
            //         <option value="">Select UAE State</option>
            //         {uaeStatesList.map((state) => (
            //           <option key={state.code} value={state.code}>
            //             {state.name}
            //           </option>
            //         ))}
            //       </select>
            //       {errors.uaeState && (
            //         <p style={{ color: "red" }}>{errors.uaeState}</p>
            //       )}
            //     </div>
            //   )}

            //   {/* Show ID Type dropdown only if a UAE state has been selected */}
            //   {formData.uaeState && (
            //     <div className="row">
            //       <h3>ID Type ?</h3>
            //       <label htmlFor="idType">
            //         Please select the ID type you want.
            //       </label>
            //       {formData.customerType === "natural" ? (
            //         <select
            //           id="idType"
            //           name="idType"
            //           value={formData.idType}
            //           onChange={handleInputChange}
            //           required
            //         >
            //           <option value="">Select ID Type</option>
            //           {trIdentifiertypeINDList.map((idTypes) => (
            //             <option
            //               key={idTypes.ROW_ID._text}
            //               value={idTypes.ROW_ID._text}
            //             >
            //               {idTypes.IDType._text}
            //             </option>
            //           ))}
            //         </select>
            //       ) : (
            //         <select
            //           id="idType"
            //           name="idType"
            //           value={formData.idType}
            //           onChange={handleInputChange}
            //           required
            //         >
            //           <option value="">Select ID Type</option>
            //           {identifierType.map((idTypes) => (
            //             <option
            //               key={idTypes.ROW_ID._text}
            //               value={idTypes.ROW_ID._text}
            //             >
            //               {idTypes.IDType._text}
            //             </option>
            //           ))}
            //         </select>
            //       )}
            //       {errors.idType && (
            //         <p style={{ color: "red" }}>{errors.idType}</p>
            //       )}
            //     </div>
            //   )}
            // </div>
            <Step2
              formData={formData}
              errors={errors}
              handleInputChange={handleInputChange}
              uaeStatesList={uaeStatesList}
              trIdentifiertypeINDList={trIdentifiertypeINDList}
              identifierType={identifierType}
            />
          )}
          {step === 3 &&
            (console.log("@CHECKING", formData.idType, formData.idTypeName),
            (
              <>
                {formData.customerType === "natural" ? (
                  <div className="row justify-content-center">
                    <h3>{formData.idTypeName}</h3>
                    {formData.idTypeName !== "Passport" ? (
                      <>
                        <div className="col-md-4">
                          <div className="card-body text-center">
                            <UploadContainer>
                              <UploadLabel htmlFor="idFrontStep3">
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
                                  <img
                                    src={
                                      selectedIDFrontCroppedImage
                                        ? require("../../assets/images/selectedidfront.png")
                                        : require("../../assets/images/unselectedidfront.png")
                                    }
                                    alt="ID Front Icon"
                                    className="icon-image"
                                  />
                                  {/* <h5 className="my-3">Front</h5> */}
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
                            {!selectedIDFrontCroppedImage && (
                              <p style={{ color: "red" }}>
                                {errors.idFrontStep3}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="card-body text-center">
                            <UploadContainer>
                              <UploadLabel htmlFor="idBackStep3">
                                <Input
                                  type="file"
                                  id="idBackStep3"
                                  name="idBackStep3"
                                  capture="environment"
                                  accept="image/*"
                                  onChange={
                                    selectedIDFrontCroppedImage
                                      ? handleIDBACKuploadFileChange
                                      : () =>
                                          alert("Please upload ID Front first")
                                  }
                                  style={{ display: "none" }}
                                  disabled={!!selectedIDBackImage}
                                />
                                <div className="upload-content">
                                  <img
                                    src={
                                      selectedIDBackImage
                                        ? require("../../assets/images/selectedidback.png")
                                        : require("../../assets/images/unselectedidback.png")
                                    }
                                    alt="ID Front Icon"
                                    className="icon-image"
                                  />
                                  {/* <h5 className="my-3">Back</h5> */}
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
                            {!selectedIDBackImage && (
                              <p style={{ color: "red" }}>
                                {errors.idBackStep3}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="card-body text-center">
                            <UploadContainer>
                              <UploadLabel htmlFor="selfieStep3">
                                <Input
                                  type="file"
                                  id="selfieStep3"
                                  name="selfieStep3"
                                  capture="user" // front camera for selfies
                                  accept="image/*"
                                  // onChange={handleSelfieUploadFileChange}
                                  style={{ display: "none" }}
                                  disabled={!!selectedSelfieImage}
                                />
                                <div className="upload-content">
                                  <img
                                    src={
                                      selectedSelfieImage
                                        ? require("../../assets/images/selectedselfie.png")
                                        : require("../../assets/images/unselectedselfie.png")
                                    }
                                    alt="Selfie Icon"
                                    className="icon-image"
                                  />
                                </div>
                              </UploadLabel>
                            </UploadContainer>
                            {selectedSelfieImage && (
                              <img
                                src={selectedSelfieImage}
                                alt="Selected Selfie"
                                className="id-preview"
                              />
                            )}
                            {!selectedSelfieImage && (
                              <p style={{ color: "red" }}>
                                {errors.selfieStep3}
                              </p>
                            )}
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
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
                                  <img
                                    src={
                                      selectedIDFrontCroppedImage
                                        ? require("../../assets/images/selectedfront.png")
                                        : require("../../assets/images/unselectedfront.png")
                                    }
                                    alt="ID Front Icon"
                                    className="icon-image"
                                  />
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
                            {!selectedIDFrontCroppedImage && (
                              <p style={{ color: "red" }}>
                                {errors.idFrontStep3}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="card-body text-center">
                            <UploadContainer>
                              <UploadLabel htmlFor="selfieStep3">
                                <Input
                                  type="file"
                                  id="selfieStep3"
                                  name="selfieStep3"
                                  capture="user" // front camera for selfies
                                  accept="image/*"
                                  // onChange={handleSelfieUploadFileChange}
                                  style={{ display: "none" }}
                                  disabled={!!selectedSelfieImage}
                                />
                                <div className="upload-content">
                                  <img
                                    src={
                                      selectedSelfieImage
                                        ? require("../../assets/images/selectedselfie.png")
                                        : require("../../assets/images/unselectedselfie.png")
                                    }
                                    alt="Selfie Icon"
                                    className="icon-image"
                                  />
                                </div>
                              </UploadLabel>
                            </UploadContainer>
                            {selectedSelfieImage && (
                              <img
                                src={selectedSelfieImage}
                                alt="Selected Selfie"
                                className="id-preview"
                              />
                            )}
                            {!selectedSelfieImage && (
                              <p style={{ color: "red" }}>
                                {errors.selfieStep3}
                              </p>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="row justify-content-center">
                    <h3>{formData.idTypeName}</h3>
                    <>
                      <div className="row">
                        <div className="col-md-4">
                          <div className="card-body text-center">
                            <UploadContainer>
                              <UploadLabel htmlFor="passportFrontStep3">
                                <Input
                                  type="file"
                                  id="passportFrontStep3"
                                  name="passportFrontStep3"
                                  accept=".pdf"
                                  onChange={handleUploadPDFFileChange}
                                  style={{ display: "none" }}
                                  disabled={
                                    !!selectedPDFFile ||
                                    !!selectedIDFrontCroppedImage
                                  }
                                />
                                <div className="upload-content">
                                  <img
                                    src={
                                      selectedPDFFile
                                        ? require("../../assets/images/selectedpdf.png")
                                        : require("../../assets/images/unselectedpdf.png")
                                    }
                                    alt="ID Front Icon"
                                    className="icon-image"
                                  />
                                </div>
                              </UploadLabel>
                            </UploadContainer>
                            {selectedPDFFile && (
                              <p className="">
                                {formData.idTypeName} uploaded.
                              </p>
                            )}
                            {!selectedPDFFile && (
                              <p style={{ color: "red" }}>
                                {errors.passportFrontStep3}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="d-flex align-items-center justify-content-center col-md-4">
                          <span
                            style={{ fontSize: "20px", fontWeight: "bold" }}
                          >
                            OR
                          </span>
                        </div>

                        <div className="col-md-4">
                          <div className="card-body text-center">
                            <UploadContainer>
                              <UploadLabel htmlFor="idFrontStep3">
                                <Input
                                  type="file"
                                  id="idFrontStep3"
                                  name="idFrontStep3"
                                  capture="environment"
                                  accept="image/*"
                                  onChange={handleUploadPDFIMGFileChange}
                                  style={{ display: "none" }}
                                  disabled={
                                    !!selectedPDFFile ||
                                    !!selectedIDFrontCroppedImage
                                  } // Disable if PDF or image is selected
                                />
                                <div className="upload-content">
                                  <img
                                    src={
                                      !selectedPDFFile &&
                                      selectedIDFrontCroppedImage
                                        ? require("../../assets/images/selecteduploadimg.png")
                                        : require("../../assets/images/unselecteduploadimg.png")
                                    }
                                    alt="ID Front Icon"
                                    className="icon-image"
                                  />
                                </div>
                              </UploadLabel>
                            </UploadContainer>
                            {!selectedPDFFile &&
                              selectedIDFrontCroppedImage && (
                                <p className="">
                                  {formData.idTypeName} uploaded.
                                </p>
                              )}
                            {!selectedPDFFile &&
                              selectedIDFrontCroppedImage && (
                                <img
                                  src={selectedIDFrontCroppedImage}
                                  alt="Selected ID Front"
                                  className="id-preview"
                                />
                              )}
                            {!selectedIDFrontCroppedImage && (
                              <p style={{ color: "red" }}>
                                {errors.idFrontStep3}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </>
                  </div>
                )}
              </>
            ))}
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
              <div className="form-container">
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
                        <div className="form-row">
                          <div className="form-field">
                            <label htmlFor="firstName">First Name*:</label>
                            <input
                              type="text"
                              id="firstName"
                              name="firstName"
                              placeholder="Enter First Name"
                              value={formData.firstName}
                              onChange={handleInputChange}
                              required
                            />
                            {!formData.firstName &&
                              !response?.LastName?.content && (
                                <p style={{ color: "red" }}>
                                  {errors.firstName}
                                </p>
                              )}
                          </div>
                          <div className="form-field">
                            <label htmlFor="lastName">Last Name*:</label>
                            <input
                              type="text"
                              id="lastName"
                              name="lastName"
                              placeholder="Enter Last Name"
                              value={formData.lastName}
                              onChange={handleInputChange}
                              required
                            />
                            {!formData.lastName &&
                              errors.lastName &&
                              !response?.FirstName?.content && (
                                <p style={{ color: "red" }}>
                                  {errors.lastName}
                                </p>
                              )}
                          </div>
                          <div className="form-field">
                            <label htmlFor="dateOfBirth">Date of Birth*:</label>
                            <DatePicker
                              style={{ width: "100%" }}
                              id="dateOfBirth"
                              selected={
                                formData.dateOfBirth
                                  ? new Date(formData.dateOfBirth)
                                  : null
                              }
                              onChange={(date) =>
                                handleInputChange({
                                  target: { name: "dateOfBirth", value: date },
                                })
                              }
                              dateFormat="dd/MM/yyyy"
                              maxDate={new Date()} // Optional: prevent future dates
                              showYearDropdown
                              scrollableYearDropdown
                              yearDropdownItemNumber={100}
                              placeholderText="Select date of birth"
                            />
                            {errors.dateOfBirth &&
                              !response?.DateOfBirth?.content && (
                                <p style={{ color: "red" }}>
                                  {errors.dateOfBirth}
                                </p>
                              )}
                          </div>
                        </div>
                        <div className="form-row">
                          <div className="form-field">
                            <label htmlFor="profession">Profession*:</label>
                            <select
                              id="profession"
                              name="profession"
                              value={formData.profession}
                              onChange={handleInputChange}
                              required
                            >
                              <option value="">Select Profession</option>
                              {professionList.map((profession) => (
                                <option
                                  key={profession.CustTypeID_Child_SUB._text}
                                  value={profession.CustTypeID_Child_SUB._text}
                                >
                                  {profession.CustTypeName_Child_SUB._text}
                                </option>
                              ))}
                            </select>
                            {!formData.profession && (
                              <p style={{ color: "red" }}>
                                {errors.profession}
                              </p>
                            )}
                          </div>
                          <div className="form-field">
                            <label htmlFor="nationality">Nationality*:</label>
                            <select
                              id="nationality"
                              name="nationality"
                              value={formData.nationality}
                              onChange={handleInputChange}
                              required
                            >
                              <option value="">Select Nationality</option>
                              {countryList.map((countries) => (
                                <option
                                  key={countries.CountryID._text}
                                  value={countries.CUBF._text}
                                >
                                  {countries.CountryName._text}
                                </option>
                              ))}
                            </select>
                            {!formData.nationality && // Ensure there's no user-entered value
                              !response?.Nationality?.content && ( // Ensure no response data is available
                                <p style={{ color: "red" }}>
                                  {errors.nationality}
                                </p>
                              )}
                          </div>
                          <div className="form-field">
                            <label htmlFor="idType">ID Type*:</label>
                            <select
                              id="idType"
                              name="idType"
                              value={formData.idType}
                              onChange={handleInputChange}
                              required
                            >
                              <option value="">Select ID Type</option>
                              {trIdentifiertypeINDList.map((idTypes) => (
                                <option
                                  key={idTypes.ROW_ID._text}
                                  value={idTypes.ROW_ID._text}
                                  data-id-type={idTypes.IDType._text}
                                >
                                  {idTypes.IDType._text}
                                </option>
                              ))}
                            </select>
                            {errors.idType && (
                              <p style={{ color: "red" }}>{errors.idType}</p>
                            )}
                          </div>
                        </div>
                        <div className="form-field">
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
                                style={{
                                  accentColor: colors.MAIN_COLOR,
                                }}
                              />
                            </div>
                          </div>
                        </div>
                        {formData.isDualNationality && (
                          <>
                            <label htmlFor="dualnationality">
                              Dual Nationality
                            </label>
                            <select
                              id="dualnationality"
                              name="dualnationality"
                              value={formData.dualnationality}
                              onChange={handleInputChange}
                              required
                            >
                              <option value="">Select Dual Nationality</option>
                              {countryList.map((countries) => (
                                <option
                                  key={countries.CountryID._text}
                                  value={countries.CUBF._text}
                                >
                                  {countries.CountryName._text}
                                </option>
                              ))}
                            </select>
                          </>
                        )}
                        <div className="form-row">
                          <div className="form-field">
                            <label htmlFor="idNumber">ID Number*:</label>
                            <input
                              type="text"
                              id="idNumber"
                              name="idNumber"
                              placeholder="Enter ID Number"
                              value={formData.idNumber}
                              onChange={handleInputChange}
                              required
                            />
                            {!formData.idNumber &&
                              !response?.DocumentNumber?.content &&
                              errors.idNumber && (
                                <p style={{ color: "red" }}>
                                  {errors.idNumber}
                                </p>
                              )}
                          </div>
                          <div className="form-field">
                            <label htmlFor="address">Address</label>
                            <input
                              type="text"
                              id="address"
                              name="address"
                              placeholder="Enter Address"
                              value={formData.address || ""}
                              onChange={handleInputChange}
                              required
                            />
                          </div>
                          <div className="form-field">
                            <label htmlFor="countryOfBirth">
                              Country of Birth*:
                            </label>
                            <select
                              id="countryOfBirth"
                              name="countryOfBirth"
                              value={formData.countryOfBirth}
                              onChange={handleInputChange}
                              required
                            >
                              <option value="">Select Country of Birth</option>
                              {countryList.map((countries) => (
                                <option
                                  key={countries.CountryID._text}
                                  value={countries.CUBF._text}
                                >
                                  {countries.CountryName._text}
                                </option>
                              ))}
                            </select>
                            {!formData.countryOfBirth && (
                              <p style={{ color: "red" }}>
                                {errors.countryOfBirth}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="form-row">
                          <div className="form-field">
                            <label htmlFor="occupation">Occupation*:</label>
                            <select
                              id="occupation"
                              name="occupation"
                              value={formData.occupation}
                              onChange={handleInputChange}
                              required
                            >
                              <option value="">Select Occupation</option>
                              {occupationList.map((occupation) => (
                                <option
                                  key={occupation.CustTypeID_Child_SUB._text}
                                  value={occupation.CustTypeID_Child_SUB._text}
                                >
                                  {occupation.CustTypeName_Child_SUB._text}
                                </option>
                              ))}
                            </select>
                            {errors.occupation && !formData.occupation && (
                              <p style={{ color: "red" }}>
                                {errors.occupation}
                              </p>
                            )}
                          </div>
                          <div className="form-field">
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
                              {sourceOfWealthList.map((sourceOfWealth) => (
                                <option
                                  key={sourceOfWealth.ID._text}
                                  value={sourceOfWealth.ID._text}
                                >
                                  {sourceOfWealth.VALUE._text}
                                </option>
                              ))}
                            </select>
                            {!formData.sourceOfWealth && (
                              <p style={{ color: "red" }}>
                                {errors.sourceOfWealth}
                              </p>
                            )}
                          </div>
                          <div className="form-field">
                            <label htmlFor="pep">PEP *:</label>
                            <select
                              id="pep"
                              name="pep"
                              value={formData.pep}
                              onChange={handleInputChange}
                              required
                            >
                              <option value="">Is the person a PEP?</option>
                              {pepList.map((peplist) => (
                                <option
                                  key={peplist.VALUE._text}
                                  value={peplist.VALUE._text}
                                >
                                  {peplist.VALUE._text}
                                </option>
                              ))}
                            </select>
                            {!formData.pep && (
                              <p style={{ color: "red" }}>{errors.pep}</p>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                    <div className="form-row">
                      <div className="form-field">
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
                      </div>
                      <div className="form-field">
                        <label htmlFor="customerEmail">Email</label>
                        <input
                          type="email"
                          id="customerEmail"
                          name="customerEmail"
                          placeholder="Enter Email"
                          value={CSEmail}
                          disabled
                          required
                        />
                      </div>
                      <div className="form-field">
                        <label htmlFor="issueDate">Issue Date</label>
                        <input
                          type="text"
                          id="issueDate"
                          name="issueDate"
                          placeholder="DD/MM/YYYY"
                          value={
                            formData.issueDate ||
                            (response?.licenseDetails?.issueDate &&
                              formatDate(
                                response?.licenseDetails?.issueDate
                              )) ||
                            ""
                          }
                          max={getLastDateOfCurrentMonth()}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-field">
                        <label htmlFor="expiryDate">Expiry Date</label>
                        <input
                          type="text"
                          id="expiryDate"
                          name="expiryDate"
                          placeholder="DD/MM/YYYY"
                          value={
                            formData.expiryDate ||
                            (response?.licenseDetails?.expiryDate &&
                              (formatDate(
                                response?.licenseDetails?.expiryDate
                              ) ||
                                dateFor(
                                  response.licenseDetails?.expiryDate
                                ))) ||
                            ""
                          }
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="form-field">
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
                        {!phoneNumber && (
                          <p style={{ color: "red" }}>{errors.customerPhone}</p>
                        )}
                      </div>
                      <div className="form-field">
                        <label htmlFor="sourceOfFunds">Source of Funds*:</label>
                        <select
                          id="sourceOfFunds"
                          name="sourceOfFunds"
                          value={formData.sourceOfFunds}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="">Select Source of Funds</option>
                          {sourceOfFundList.map((sofFundslist) => (
                            <option
                              key={sofFundslist.id_source._text}
                              value={sofFundslist.id_source._text}
                            >
                              {sofFundslist.Account_Classification._text}
                            </option>
                          ))}
                        </select>
                        {!formData.sourceOfFunds && (
                          <p style={{ color: "red" }}>{errors.sourceOfFunds}</p>
                        )}
                      </div>
                    </div>
                    <div className="form-field">
                      <label htmlFor="residencyStatus">
                        Residency Status*:
                      </label>
                      <select
                        id="residencyStatus"
                        name="residencyStatus"
                        value={formData.residencyStatus}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select Residency Status</option>
                        {residencystatusList.map((residencylist) => (
                          <option
                            key={residencylist.residencyID._text}
                            value={residencylist.residencyID._text}
                          >
                            {residencylist.residencyName._text}
                          </option>
                        ))}
                      </select>
                      {errors.residencyStatus && !formData.residencyStatus && (
                        <p style={{ color: "red" }}>{errors.residencyStatus}</p>
                      )}
                    </div>
                    {formData.customerType === "legal" && (
                      <>
                        <div className="form-row">
                          <div className="form-field">
                            <label htmlFor="legalName">Legal Name*:</label>
                            <input
                              type="text"
                              id="legalName"
                              name="legalName"
                              placeholder="Enter Legal Name"
                              value={
                                formData.legalName ||
                                response.licenseDetails.tradeName ||
                                response.tradeInfo.tradeName
                              }
                              onChange={handleInputChange}
                              required
                            />
                            {!formData.legalName && (
                              <p style={{ color: "red" }}>{errors.legalName}</p>
                            )}
                          </div>

                          <div className="form-field">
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
                              {businessActivityList.map((bussinessActivity) => (
                                <option
                                  key={bussinessActivity.CustTypeID._text}
                                  value={
                                    bussinessActivity.CustTypeID_Child_SUB._text
                                  }
                                >
                                  {
                                    bussinessActivity.CustTypeName_Child_SUB
                                      ._text
                                  }
                                </option>
                              ))}
                            </select>
                            {!formData.businessActivity && (
                              <p style={{ color: "red" }}>
                                {errors.businessActivity}
                              </p>
                            )}
                          </div>
                          <div className="form-field">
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
                            {!formData.incorporationDate && (
                              <p style={{ color: "red" }}>
                                {errors.incorporationDate}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="form-row">
                          <div className="form-field">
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

                              {countryList.map((countries) => (
                                <option
                                  key={countries.CountryID._text}
                                  value={countries.CUBF._text}
                                >
                                  {countries.CountryName._text}
                                </option>
                              ))}
                            </select>
                            {!formData.countryIncorporation && (
                              <p style={{ color: "red" }}>
                                {errors.countryIncorporation}
                              </p>
                            )}
                          </div>
                          <div className="form-field">
                            <label htmlFor="licenseType">License Type*:</label>
                            <select
                              id="licenseType"
                              name="licenseType"
                              value={formData.licenseType}
                              onChange={handleInputChange}
                              required
                            >
                              <option value="">Select License Type</option>
                              {identifierType.map((shLicenseType) => (
                                <option
                                  key={shLicenseType.ROW_ID._text}
                                  value={shLicenseType.ROW_ID._text}
                                >
                                  {shLicenseType.IDType._text}
                                </option>
                              ))}
                            </select>

                            {!formData.licenseType && (
                              <p style={{ color: "red" }}>
                                {errors.licenseType}
                              </p>
                            )}
                          </div>
                          <div className="form-field">
                            <label htmlFor="licensenumber">
                              License Number*:
                            </label>
                            <input
                              type="text"
                              id="licensenumber"
                              name="licensenumber"
                              placeholder="Enter License Number"
                              value={
                                formData.licensenumber ||
                                response.licenseDetails.licenseNumber
                              }
                              onChange={handleInputChange}
                              required
                            />
                            {!formData.licensenumber &&
                              !response?.DocumentNumber?.content &&
                              errors.licensenumber && (
                                <p style={{ color: "red" }}>
                                  {errors.licensenumber}
                                </p>
                              )}
                          </div>
                        </div>
                        <div className="form-row">
                          <div className="form-field">
                            <label htmlFor="registeredOfficeAddress">
                              Registered Office Address:
                            </label>
                            <input
                              type="text"
                              id="registeredOfficeAddress"
                              name="registeredOfficeAddress"
                              placeholder="Enter Registered Office Address"
                              value={formData.registeredOfficeAddress}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="form-field">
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
                              {countryList.map((countries) => (
                                <option
                                  key={countries.CountryID._text}
                                  value={countries.CUBF._text}
                                >
                                  {countries.CountryName._text}
                                </option>
                              ))}
                            </select>
                            {!formData.sourceOfFundsCountry && (
                              <p style={{ color: "red" }}>
                                {errors.sourceOfFundsCountry}
                              </p>
                            )}
                          </div>
                          <div className="form-field">
                            <label htmlFor="managementCompany">
                              Management Company:
                            </label>
                            <input
                              type="text"
                              id="managementCompany"
                              name="managementCompany"
                              placeholder="Enter Management Company"
                              value={formData.managementCompany}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                        <div className="form-row">
                          <div className="form-field">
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
                              {countryList.map((countries) => (
                                <option
                                  key={countries.CountryID._text}
                                  value={countries.CUBF._text}
                                >
                                  {countries.CountryName._text}
                                </option>
                              ))}
                            </select>
                            {!formData.countriesOfOperation && (
                              <p style={{ color: "red" }}>
                                {errors.countriesOfOperation}
                              </p>
                            )}
                          </div>
                          <div className="form-field">
                            <label htmlFor="jurisdiction">Jurisdiction:</label>
                            <select
                              id="jurisdiction"
                              name="jurisdiction"
                              value={formData.jurisdiction}
                              onChange={handleInputChange}
                            >
                              <option value="">Select Jurisdiction</option>
                              {jurisdictionList.map((jurisdictionlist) => (
                                <option
                                  key={jurisdictionlist.JurisdictionID._text}
                                  value={jurisdictionlist.JurisdictionID._text}
                                >
                                  {jurisdictionlist.JurisdictionName._text}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="form-field">
                            <label htmlFor="trn">TRN</label>
                            <input
                              type="text"
                              id="trn"
                              name="trn"
                              placeholder="Enter TRN"
                              value={formData.trn}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                        <div className="form-row">
                          <div className="form-field">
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
                              {licenseCategoryList.map((licenseCateg) => (
                                <option
                                  key={licenseCateg.CustTypeID_Child._text}
                                  value={licenseCateg.CustTypeID_Child._text}
                                >
                                  {licenseCateg.CustTypeName_Child._text}
                                </option>
                              ))}
                            </select>
                            {errors.licenseCategory &&
                              !formData.licenseCategory && (
                                <p style={{ color: "red" }}>
                                  {errors.licenseCategory}
                                </p>
                              )}
                          </div>
                          <div className="form-field">
                            <label htmlFor="licensingAuthorityDetails">
                              Licensing Authority Details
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
                          </div>
                          <div className="form-field">
                            <label htmlFor="addressExpiryDate">
                              Address Expiry Date
                            </label>
                            <input
                              type="date"
                              id="addressExpiryDate"
                              name="addressExpiryDate"
                              value={formData.addressExpiryDate}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </>
                )}{" "}
              </div>{" "}
            </div>
          )}

          {step === 5 && (
            <>
              {formData.customerType === "legal" ? (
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
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          marginTop: "10px",
                          alignSelf: "center",
                          justifyContent: "center",
                        }}
                      >
                        {entityType.map((entity) => (
                          <div
                            key={entity.EntityID._text}
                            style={{ marginRight: "20px" }}
                          >
                            <input
                              type="radio"
                              id={entity.EntityName._text
                                .toLowerCase()
                                .replace(/\s+/g, "")}
                              name="entityType"
                              value={entity.EntityName._text}
                              checked={
                                formData.entityType === entity.EntityName._text
                              }
                              onChange={handleInputChange}
                              style={{
                                accentColor: colors.MAIN_COLOR, // Change the radio button color here
                              }}
                            />
                            <label
                              style={{
                                fontSize: 10,
                                minWidth: 30,
                                fontWeight: "bold",
                              }}
                              htmlFor={entity.EntityName._text
                                .toLowerCase()
                                .replace(/\s+/g, "")}
                            >
                              {entity.EntityName._text}
                            </label>
                          </div>
                        ))}
                      </div>
                      {formData.entityType === "NATURAL PERSON" && (
                        <>
                          {!isShareholderDetCollapsed && (
                            <>
                              <div className="form-row">
                                <div className="form-field">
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
                                  {!formData.fullname && (
                                    <p style={{ color: "red" }}>
                                      {errors.fullname}
                                    </p>
                                  )}
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharerescountry">
                                    Country of Residence*:
                                  </label>
                                  <select
                                    id="sharerescountry"
                                    name="sharerescountry"
                                    value={formData.sharerescountry}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">Select Country</option>
                                    {countryList.map((countries) => (
                                      <option
                                        key={countries.CountryID._text}
                                        value={countries.CUBF._text}
                                      >
                                        {countries.CountryName._text}
                                      </option>
                                    ))}
                                  </select>
                                  {!formData.sharerescountry && (
                                    <p style={{ color: "red" }}>
                                      {errors.sharerescountry}
                                    </p>
                                  )}
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharenationality">
                                    Nationality*:
                                  </label>
                                  <select
                                    id="sharenationality"
                                    name="sharenationality"
                                    value={formData.sharenationality || ""}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">Select Nationality</option>
                                    {countryList.map((countries) => (
                                      <option
                                        key={countries.CountryID._text}
                                        value={countries.CUBF._text}
                                      >
                                        {countries.CountryName._text}
                                      </option>
                                    ))}
                                  </select>
                                  {!formData.sharenationality && (
                                    <p style={{ color: "red" }}>
                                      {errors.sharenationality}
                                    </p>
                                  )}
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharedateofbirth">
                                    Date of Birth*:
                                  </label>
                                  <input
                                    type="date"
                                    id="sharedateofbirth"
                                    name="sharedateofbirth"
                                    value={formData.sharedateofbirth}
                                    onChange={handleInputChange}
                                    required
                                  />
                                  {!formData.sharedateofbirth && (
                                    <p style={{ color: "red" }}>
                                      {errors.sharedateofbirth}
                                    </p>
                                  )}
                                </div>
                                <div className="form-field">
                                  <label htmlFor="shareplaceofbirth">
                                    Place of Birth
                                  </label>
                                  <select
                                    id="shareplaceofbirth"
                                    name="shareplaceofbirth"
                                    value={formData.shareplaceofbirth}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">
                                      Select Place of Birth
                                    </option>
                                    {countryList.map((countries) => (
                                      <option
                                        key={countries.CountryID._text}
                                        value={countries.CUBF._text}
                                      >
                                        {countries.CountryName._text}
                                      </option>
                                    ))}
                                  </select>
                                  {errors.shareplaceofbirth && (
                                    <p style={{ color: "red" }}>
                                      {errors.shareplaceofbirth}
                                    </p>
                                  )}
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharenaturalphonenumber">
                                    Phone*:
                                  </label>
                                  <input
                                    type="tel"
                                    id="sharenaturalphonenumber"
                                    name="sharenaturalphonenumber"
                                    placeholder="Enter Phone Number"
                                    value={formData.sharenaturalphonenumber}
                                    onChange={handleInputChange}
                                    // disabled
                                    required
                                  />
                                  {!formData.sharenaturalphonenumber && (
                                    <p style={{ color: "red" }}>
                                      {errors.sharenaturalphonenumber}
                                    </p>
                                  )}
                                </div>
                                <div className="form-field">
                                  <label htmlFor="shareemail">Email</label>
                                  <input
                                    type="email"
                                    id="shareemail"
                                    name="shareemail"
                                    placeholder="Enter Email"
                                    value={formData.shareemail}
                                    onChange={handleInputChange}
                                    // disabled
                                    required
                                  />
                                </div>
                                <div className="form-field">
                                  <label htmlFor="shareaddress">Address</label>
                                  <input
                                    type="text"
                                    id="shareaddress"
                                    name="shareaddress"
                                    placeholder="Enter Address"
                                    value={formData.shareaddress}
                                    onChange={handleInputChange}
                                    required
                                  />
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharesourceoffunds">
                                    Source of Funds*:
                                  </label>
                                  <select
                                    id="sharesourceoffunds"
                                    name="sharesourceoffunds"
                                    value={formData.sharesourceoffunds}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">
                                      Select Source of Funds
                                    </option>
                                    {sourceOfFundList.map((sofFundslist) => (
                                      <option
                                        key={sofFundslist.id_source._text}
                                        value={sofFundslist.id_source._text}
                                        Account_Classification={
                                          sofFundslist.Account_Classification
                                            ._text
                                        }
                                      >
                                        {
                                          sofFundslist.Account_Classification
                                            ._text
                                        }
                                      </option>
                                    ))}
                                  </select>
                                  {!formData.sharesourceoffunds && (
                                    <p style={{ color: "red" }}>
                                      {errors.sharesourceoffunds}
                                    </p>
                                  )}
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharesourceofwealth">
                                    Source of Wealth
                                  </label>
                                  <select
                                    id="sharesourceofwealth"
                                    name="sharesourceofwealth"
                                    value={formData.sharesourceofwealth}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">
                                      Select Source of Wealth
                                    </option>
                                    {sourceOfWealthList.map(
                                      (sourceOfWealth) => (
                                        <option
                                          key={sourceOfWealth.ID._text}
                                          value={sourceOfWealth.ID._text}
                                          isActive={
                                            sourceOfWealth.isActive._text
                                          }
                                        >
                                          {sourceOfWealth.VALUE._text}
                                        </option>
                                      )
                                    )}
                                  </select>
                                </div>
                                <div className="form-field">
                                  <label htmlFor="shareoccupation">
                                    Occupation*:
                                  </label>
                                  <select
                                    id="shareoccupation"
                                    name="shareoccupation"
                                    value={formData.shareoccupation}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">Select Occupation</option>
                                    {occupationList.map((occupation) => (
                                      <option
                                        key={
                                          occupation.CustTypeID_Child_SUB._text
                                        }
                                        value={
                                          occupation.CustTypeID_Child_SUB._text
                                        }
                                        CustTypeName_Child_SUB={
                                          occupation.CustTypeName_Child_SUB
                                            ._text
                                        }
                                      >
                                        {
                                          occupation.CustTypeName_Child_SUB
                                            ._text
                                        }
                                      </option>
                                    ))}
                                  </select>
                                  {!formData.shareoccupation && (
                                    <p style={{ color: "red" }}>
                                      {errors.shareoccupation}
                                    </p>
                                  )}
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharedexpectedincome">
                                    Expected Income Range Annually
                                  </label>
                                  <input
                                    type="number"
                                    id="sharedexpectedincome"
                                    name="sharedexpectedincome"
                                    placeholder="Enter expected income (e.g., 50000)"
                                    value={formData.sharedexpectedincome}
                                    onChange={handleInputChange}
                                    required
                                  />
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharepep">PEP *:</label>
                                  <select
                                    id="sharepep"
                                    name="sharepep"
                                    value={formData.sharepep}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">
                                      Is the person a PEP?
                                    </option>
                                    {pepList.map((peplist) => (
                                      <option
                                        key={peplist.ID._text}
                                        value={peplist.VALUE._text}
                                      >
                                        {peplist.VALUE._text}
                                      </option>
                                    ))}
                                  </select>
                                  {!formData.sharepep && (
                                    <p style={{ color: "red" }}>
                                      {errors.sharepep}
                                    </p>
                                  )}
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharenaturalpercentage">
                                    % Shareholding
                                  </label>
                                  <input
                                    type="number"
                                    id="sharenaturalpercentage"
                                    name="sharenaturalpercentage"
                                    placeholder="Enter % Shareholding (e.g., -10)"
                                    value={formData.sharenaturalpercentage}
                                    onChange={(e) => {
                                      const value = Number(e.target.value); // Allow negative values
                                      setFormData({
                                        ...formData,
                                        sharenaturalpercentage: value,
                                      });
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
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharedualnationality">
                                    Dual Nationality
                                  </label>
                                  <select
                                    id="sharedualnationality"
                                    name="sharedualnationality"
                                    value={formData.sharedualnationality}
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

                                    {countryList.map((countries) => (
                                      <option
                                        key={countries.CountryID._text}
                                        value={countries.CUBF._text}
                                      >
                                        {countries.CountryName._text}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div className="form-field">
                                  <label htmlFor="idType">ID Type</label>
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
                                    {trIdentifiertypeINDList.map((idTypes) => (
                                      <option
                                        key={idTypes.ROW_ID._text}
                                        value={idTypes.ROW_ID._text}
                                        data-id-type={idTypes.IDType._text}
                                      >
                                        {idTypes.IDType._text}
                                      </option>
                                    ))}

                                    {/* Add more ID types as needed */}
                                  </select>
                                </div>
                                <div className="form-field">
                                  <label htmlFor="Number">Number</label>
                                  <input
                                    type="text"
                                    id="Number"
                                    name="Number"
                                    placeholder="Enter Number"
                                    value={formData.Number}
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
                                <div className="form-field">
                                  {/* ID Expiry Datepicker */}

                                  <label htmlFor="idExpiryDate">
                                    ID Expiry
                                  </label>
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
                                <div className="form-field">
                                  {/* ID Place of Issue Dropdown */}

                                  <label htmlFor="idPlaceOfIssue">
                                    ID Place of Issue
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
                                    <option value="">
                                      Select Place of Issue
                                    </option>
                                    {countryList.map((countries) => (
                                      <option
                                        key={countries.CountryID._text}
                                        value={countries.CUBF._text}
                                      >
                                        {countries.CountryName._text}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              </div>
                            </>
                          )}
                        </>
                      )}{" "}
                      {formData.entityType === "LEGAL ENTITIES" && (
                        <>
                          {!isShareholderDetCollapsed && (
                            <>
                              <div className="form-row">
                                <div className="form-field">
                                  <label htmlFor="legalname">
                                    Legal Name*:
                                  </label>
                                  <input
                                    type="text"
                                    id="legalname"
                                    name="legalname"
                                    placeholder="Enter Legal Name"
                                    value={formData.legalname}
                                    onChange={handleInputChange}
                                    required
                                  />
                                  {!formData.legalname && (
                                    <p style={{ color: "red" }}>
                                      {errors.legalname}
                                    </p>
                                  )}
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharedateofincorp">
                                    Date of Incorporation*:
                                  </label>
                                  <input
                                    type="date"
                                    id="sharedateofincorp"
                                    name="sharedateofincorp"
                                    value={formData.sharedateofincorp}
                                    onChange={handleInputChange}
                                    required
                                  />
                                  {!formData.sharedateofincorp && (
                                    <p style={{ color: "red" }}>
                                      {errors.sharedateofincorp}
                                    </p>
                                  )}
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharecountrincorporation">
                                    Country of Incorporation*:
                                  </label>
                                  <select
                                    id="sharecountrincorporation"
                                    name="sharecountrincorporation"
                                    value={formData.sharecountrincorporation}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">Select Country</option>
                                    {countryList.map((countries) => (
                                      <option
                                        key={countries.CountryID._text}
                                        value={countries.CUBF._text}
                                        CountryName={
                                          countries.CountryName._text
                                        }
                                      >
                                        {countries.CountryName._text}
                                      </option>
                                    ))}
                                  </select>
                                  {!formData.sharecountrincorporation && (
                                    <p style={{ color: "red" }}>
                                      {errors.sharecountrincorporation}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="form-row">
                                <div className="form-field">
                                  <label htmlFor="sharetype">Type</label>
                                  <select
                                    id="sharetype"
                                    name="sharetype"
                                    value={formData.sharetype}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">Select Type</option>
                                    {shareholderTypeList.map((shType) => (
                                      <option
                                        key={shType.LOV_ID._text}
                                        value={shType.LOV_ID._text}
                                      >
                                        {shType.Title._text}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharelicensetype">
                                    License Type*:
                                  </label>
                                  <select
                                    id="sharelicensetype"
                                    name="sharelicensetype"
                                    value={formData.sharelicensetype}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">
                                      Select License Type
                                    </option>
                                    {identifierType.map((shLicenseType) => (
                                      <option
                                        key={shLicenseType.ROW_ID._text}
                                        value={shLicenseType.ROW_ID._text}
                                        IDType={shLicenseType.IDType._text}
                                      >
                                        {shLicenseType.IDType._text}
                                      </option>
                                    ))}
                                  </select>
                                  {!formData.sharelicensetype && (
                                    <p style={{ color: "red" }}>
                                      {errors.sharelicensetype}
                                    </p>
                                  )}
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharelicensenumber">
                                    License Number*:
                                  </label>
                                  <input
                                    type="text"
                                    id="sharelicensenumber"
                                    name="sharelicensenumber"
                                    placeholder="Enter License Number"
                                    value={formData.sharelicensenumber}
                                    onChange={handleInputChange}
                                    required
                                  />
                                  {!formData.sharelicensenumber && (
                                    <p style={{ color: "red" }}>
                                      {errors.sharelicensenumber}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="form-row">
                                <div className="form-field">
                                  <label htmlFor="sharissuedate">
                                    Issue Date
                                  </label>
                                  <input
                                    type="date"
                                    id="sharissuedate"
                                    name="sharissuedate"
                                    value={formData.sharissuedate}
                                    onChange={handleInputChange}
                                    max={getLastDateOfCurrentMonth()}
                                    required
                                  />
                                </div>
                                <div className="form-field">
                                  <label htmlFor="shareexpirydate">
                                    Expiry Date
                                  </label>
                                  <input
                                    type="date"
                                    id="shareexpirydate"
                                    name="shareexpirydate"
                                    value={formData.shareexpirydate}
                                    onChange={handleInputChange}
                                    required
                                  />
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharebusinessactivity">
                                    Business Activity*:
                                  </label>
                                  <select
                                    id="sharebusinessactivity"
                                    name="sharebusinessactivity"
                                    value={formData.sharebusinessactivity}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">
                                      Select Business Activity
                                    </option>
                                    {occupationList.map((occupation) => (
                                      <option
                                        key={
                                          occupation.CustTypeID_Child_SUB._text
                                        }
                                        value={
                                          occupation.CustTypeID_Child_SUB._text
                                        }
                                        CustTypeName_Child_SUB={
                                          occupation.CustTypeName_Child_SUB
                                            ._text
                                        }
                                      >
                                        {
                                          occupation.CustTypeName_Child_SUB
                                            ._text
                                        }
                                      </option>
                                    ))}
                                  </select>
                                  {!formData.sharebusinessactivity && (
                                    <p style={{ color: "red" }}>
                                      {errors.sharebusinessactivity}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="form-row">
                                <div className="form-field">
                                  <label htmlFor="shareoperationcountry">
                                    Countries of Operation*:
                                  </label>
                                  <select
                                    id="shareoperationcountry"
                                    name="shareoperationcountry"
                                    value={formData.shareoperationcountry}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">Select Country</option>
                                    {countryList.map((countries) => (
                                      <option
                                        key={countries.CountryID._text}
                                        value={countries.CUBF._text}
                                        CountryName={
                                          countries.CountryName._text
                                        }
                                      >
                                        {countries.CountryName._text}
                                      </option>
                                    ))}
                                  </select>
                                  {!formData.shareoperationcountry && (
                                    <p style={{ color: "red" }}>
                                      {errors.shareoperationcountry}
                                    </p>
                                  )}
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharesourceoffunds">
                                    Source of Funds*:
                                  </label>
                                  <select
                                    id="sharesourceoffunds"
                                    name="sharesourceoffunds"
                                    value={formData.sharesourceoffunds}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">
                                      Select Source of Funds
                                    </option>
                                    {sourceOfFundList.map((sofFundslist) => (
                                      <option
                                        key={sofFundslist.id_source._text}
                                        value={sofFundslist.id_source._text}
                                        Account_Classification={
                                          sofFundslist.Account_Classification
                                            ._text
                                        }
                                      >
                                        {
                                          sofFundslist.Account_Classification
                                            ._text
                                        }
                                      </option>
                                    ))}
                                  </select>
                                  {!formData.sharesourceoffunds && (
                                    <p style={{ color: "red" }}>
                                      {errors.sharesourceoffunds}
                                    </p>
                                  )}
                                </div>
                                <div className="form-field">
                                  <label htmlFor="shareregisteredofficeaddress">
                                    Registered Office Address
                                  </label>
                                  <input
                                    type="text"
                                    id="shareregisteredofficeaddress"
                                    name="shareregisteredofficeaddress"
                                    placeholder="Enter Registered Office Address"
                                    value={
                                      formData.shareregisteredofficeaddress
                                    }
                                    onChange={handleInputChange}
                                    required
                                  />
                                </div>
                              </div>
                              <div className="form-row">
                                <div className="form-field">
                                  <label htmlFor="sharecountrysourceoffunds">
                                    Countries Source of Funds*:
                                  </label>
                                  <select
                                    id="sharecountrysourceoffunds"
                                    name="sharecountrysourceoffunds"
                                    value={formData.sharecountrysourceoffunds}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">Select Country</option>
                                    {countryList.map((countries) => (
                                      <option
                                        key={countries.CountryID._text}
                                        value={countries.CUBF._text}
                                        CountryName={
                                          countries.CountryName._text
                                        }
                                      >
                                        {countries.CountryName._text}
                                      </option>
                                    ))}
                                  </select>
                                  {!formData.sharecountrysourceoffunds && (
                                    <p style={{ color: "red" }}>
                                      {errors.sharecountrysourceoffunds}
                                    </p>
                                  )}
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharemail">Email</label>
                                  <input
                                    type="email"
                                    id="sharemail"
                                    name="sharemail"
                                    placeholder="Enter Email"
                                    value={formData.sharemail}
                                    onChange={handleInputChange}
                                    // disabled
                                    required
                                  />
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharelegalphonenumber">
                                    Phone*:
                                  </label>
                                  <input
                                    type="tel"
                                    id="sharelegalphonenumber"
                                    name="sharelegalphonenumber"
                                    placeholder="Enter Phone Number"
                                    value={formData.sharelegalphonenumber}
                                    onChange={handleInputChange}
                                    // disabled
                                    required
                                  />
                                  {!formData.sharelegalphonenumber && (
                                    <p style={{ color: "red" }}>
                                      {errors.sharelegalphonenumber}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="form-row">
                                <div className="form-field">
                                  <label htmlFor="shareotherdetails">
                                    Other Details
                                  </label>
                                  <input
                                    type="text"
                                    id="shareotherdetails"
                                    name="shareotherdetails"
                                    placeholder="Enter any other details"
                                    value={formData.shareotherdetails}
                                    onChange={handleInputChange}
                                  />
                                </div>
                                <div className="form-field">
                                  <label htmlFor="sharelegalpercentage">
                                    % Shareholding*:
                                  </label>
                                  <input
                                    type="number"
                                    id="sharelegalpercentage"
                                    name="sharelegalpercentage"
                                    placeholder="Enter % Shareholding (e.g., -10)"
                                    value={formData.sharelegalpercentage}
                                    onChange={(e) => {
                                      const value = Number(e.target.value); // Allow negative values
                                      setFormData({
                                        ...formData,
                                        sharelegalpercentage: value,
                                      });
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
                                </div>
                              </div>
                            </>
                          )}
                          {/* //////////UBO DETAILS//// */}
                          <h3
                            className={`section-heading ${
                              isUBODetCollapsed ? "collapsed" : ""
                            }`}
                            onClick={() => toggleSection("ubodetails")}
                          >
                            UBO DETAILS
                            <span className="arrow">
                              {isUBODetCollapsed ? "▼" : "▲"}
                            </span>
                          </h3>
                          {!isUBODetCollapsed && (
                            <>
                              <div className="form-row">
                                <div className="form-field">
                                  <label htmlFor="ubofullname">
                                    Full Name*:
                                  </label>
                                  <input
                                    type="text"
                                    id="ubofullname"
                                    name="ubofullname"
                                    placeholder="Enter Full Name"
                                    value={formData.ubofullname}
                                    onChange={handleInputChange}
                                    required
                                  />
                                </div>
                                <div className="form-field">
                                  <label htmlFor="ubocountryOfResidence">
                                    Country of Residence*:
                                  </label>
                                  <select
                                    id="ubocountryOfResidence"
                                    name="ubocountryOfResidence"
                                    value={formData.ubocountryOfResidence}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">Select Country</option>

                                    {countryList.map((countries) => (
                                      <option
                                        key={countries.CountryID._text}
                                        value={countries.CUBF._text}
                                      >
                                        {countries.CountryName._text}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div className="form-field">
                                  <label htmlFor="ubonationality">
                                    Nationality*:
                                  </label>
                                  <select
                                    id="ubonationality"
                                    name="ubonationality"
                                    value={formData.ubonationality}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">Select Nationality</option>
                                    {countryList.map((countries) => (
                                      <option
                                        key={countries.CountryID._text}
                                        value={countries.CUBF._text}
                                      >
                                        {countries.CountryName._text}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              </div>
                              <div className="form-row">
                                <div className="form-field">
                                  <label htmlFor="ubodateOfBirth">
                                    Date of Birth
                                  </label>
                                  <input
                                    type="date"
                                    id="ubodateOfBirth"
                                    name="ubodateOfBirth"
                                    value={formData.ubodateOfBirth}
                                    onChange={handleInputChange}
                                    required
                                  />
                                </div>
                                <div className="form-field">
                                  <label htmlFor="ubocustomerPhone">
                                    Phone*:
                                  </label>
                                  <input
                                    type="tel"
                                    id="ubocustomerPhone"
                                    name="ubocustomerPhone"
                                    placeholder="Enter Phone Number"
                                    value={formData.ubocustomerPhone}
                                    onChange={handleInputChange}
                                    // disabled
                                    required
                                  />
                                </div>
                                <div className="form-field">
                                  <label htmlFor="uboplaceOfBirth">
                                    Place of Birth*:
                                  </label>
                                  <select
                                    id="uboplaceOfBirth"
                                    name="uboplaceOfBirth"
                                    value={formData.uboplaceOfBirth}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">
                                      Select Place of Birth
                                    </option>
                                    {countryList.map((countries) => (
                                      <option
                                        key={countries.CountryID._text}
                                        value={countries.CUBF._text}
                                      >
                                        {countries.CountryName._text}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              </div>
                              <div className="form-row">
                                <div className="form-field">
                                  <label htmlFor="ubocustomerEmail">
                                    Email*:
                                  </label>
                                  <input
                                    type="email"
                                    id="ubocustomerEmail"
                                    name="ubocustomerEmail"
                                    placeholder="Enter Email"
                                    value={formData.ubocustomerEmail}
                                    onChange={handleInputChange}
                                    // disabled
                                    required
                                  />
                                </div>
                                <div className="form-field">
                                  <label htmlFor="uboaddress">Address*</label>
                                  <input
                                    type="text"
                                    id="uboaddress"
                                    name="uboaddress"
                                    placeholder="Enter Address"
                                    value={formData.uboaddress}
                                    onChange={handleInputChange}
                                    required
                                  />
                                </div>
                                <div className="form-field">
                                  <label htmlFor="ubosourceOfFunds">
                                    Source of Funds*:
                                  </label>
                                  <select
                                    id="ubosourceOfFunds"
                                    name="ubosourceOfFunds"
                                    value={formData.ubosourceOfFunds}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">
                                      Select Source of Funds
                                    </option>
                                    {sourceOfFundList.map((sofFundslist) => (
                                      <option
                                        key={sofFundslist.id_source._text}
                                        value={sofFundslist.id_source._text}
                                      >
                                        {
                                          sofFundslist.Account_Classification
                                            ._text
                                        }
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              </div>
                              <div className="form-row">
                                <div className="form-field">
                                  <label htmlFor="ubosourceofwealth">
                                    Source of Wealth
                                  </label>
                                  <select
                                    id="ubosourceofwealth"
                                    name="ubosourceofwealth"
                                    value={formData.ubosourceofwealth}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">
                                      Select Source of Wealth
                                    </option>
                                    {sourceOfWealthList.map(
                                      (sourceOfWealth) => (
                                        <option
                                          key={sourceOfWealth.ID._text}
                                          value={sourceOfWealth.ID._text}
                                          isActive={
                                            sourceOfWealth.isActive._text
                                          }
                                        >
                                          {sourceOfWealth.VALUE._text}
                                        </option>
                                      )
                                    )}
                                  </select>
                                </div>
                                <div className="form-field">
                                  <label htmlFor="ubooccupation">
                                    Occupation*:
                                  </label>
                                  <select
                                    id="ubooccupation"
                                    name="ubooccupation"
                                    value={formData.ubooccupation}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">Select Occupation</option>
                                    {occupationList.map((occupation) => (
                                      <option
                                        key={
                                          occupation.CustTypeID_Child_SUB._text
                                        }
                                        value={
                                          occupation.CustTypeID_Child_SUB._text
                                        }
                                        CustTypeName_Child_SUB={
                                          occupation.CustTypeName_Child_SUB
                                            ._text
                                        }
                                      >
                                        {
                                          occupation.CustTypeName_Child_SUB
                                            ._text
                                        }
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div className="form-field">
                                  <label htmlFor="uboexpectedincome">
                                    Expected Income Range Annually
                                  </label>
                                  <input
                                    type="number"
                                    id="uboexpectedincome"
                                    name="uboexpectedincome"
                                    placeholder="Enter expected income (e.g., 50000)"
                                    value={formData.uboexpectedincome}
                                    onChange={handleInputChange}
                                    required
                                  />
                                </div>
                              </div>
                              <div className="form-row">
                                <div className="form-field">
                                  <label htmlFor="ubopep">PEP *:</label>
                                  <select
                                    id="ubopep"
                                    name="ubopep"
                                    value={formData.ubopep}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">
                                      Is the person a PEP?
                                    </option>
                                    {pepList.map((peplist) => (
                                      <option
                                        ID={peplist.ID._text}
                                        VALUE={peplist.VALUE._text}
                                        isActive={peplist.isActive._text}
                                      >
                                        {peplist.VALUE._text}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div className="form-field">
                                  <label htmlFor="uboshareholding">
                                    % Shareholding*:
                                  </label>
                                  <input
                                    type="number"
                                    id="uboshareholding"
                                    name="uboshareholding"
                                    placeholder="Enter % Shareholding (e.g., -10)"
                                    value={formData.uboshareholding}
                                    onChange={(e) => {
                                      const value = Number(e.target.value); // Allow negative values
                                      setFormData({
                                        ...formData,
                                        uboshareholding: value,
                                      });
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
                                </div>
                                {/* <div className="form-field">
                                  <label htmlFor="ubodualNationality">
                                    Dual Nationality*:
                                  </label>
                                  <select
                                    id="ubodualNationality"
                                    name="ubodualNationality"
                                    value={formData.ubodualNationality}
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

                                    {countryList.map((countries) => (
                                      <option
                                        key={countries.CountryID._text}
                                        value={countries.CUBF._text}
                                      >
                                        {countries.CountryName._text}
                                      </option>
                                    ))}
                                  </select>
                                </div> */}
                              </div>
                              <div className="form-row">
                                <div className="form-field">
                                  {/* ID Type Dropdown */}

                                  <label htmlFor="uboidType">ID Type</label>
                                  <select
                                    id="uboidType"
                                    name="uboidType"
                                    value={formData.uboidType}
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
                                    {trIdentifiertypeINDList.map((idTypes) => (
                                      <option
                                        key={idTypes.ROW_ID._text}
                                        value={idTypes.ROW_ID._text}
                                        data-id-type={idTypes.IDType._text}
                                      >
                                        {idTypes.IDType._text}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div className="form-field">
                                  {/* Number Input Field */}

                                  <label htmlFor="uboidNumber">Number</label>
                                  <input
                                    type="text"
                                    id="uboidNumber"
                                    name="uboidNumber"
                                    placeholder="Enter ID Number"
                                    value={formData.uboidNumber}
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
                                <div className="form-field">
                                  {/* ID Expiry Datepicker */}

                                  <label htmlFor="uboidExpiryDate">
                                    ID Expiry
                                  </label>
                                  <input
                                    type="date"
                                    id="uboidExpiryDate"
                                    name="uboidExpiryDate"
                                    value={formData.uboidExpiryDate}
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
                              </div>
                              <div className="form-field">
                                {/* ID Place of Issue Dropdown */}
                                <label htmlFor="uboidPlaceOfIssue">
                                  ID Place of Issue
                                </label>
                                <select
                                  id="uboidPlaceOfIssue"
                                  name="uboidPlaceOfIssue"
                                  value={formData.uboidPlaceOfIssue}
                                  onChange={handleInputChange}
                                  required
                                  style={{
                                    width: "100%",
                                    padding: "8px",
                                    border: "1px solid #ccc",
                                    borderRadius: "4px",
                                  }}
                                >
                                  <option value="">
                                    Select Place of Issue
                                  </option>
                                  {countryList.map((countries) => (
                                    <option
                                      key={countries.CountryID._text}
                                      value={countries.CUBF._text}
                                    >
                                      {countries.CountryName._text}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </>
                          )}{" "}
                        </>
                      )}{" "}
                      {formData.entityType === "TRUST" && (
                        <>
                          {!isShareholderDetCollapsed && (
                            <>
                              <div className="form-row">
                                <div className="form-field">
                                  <label htmlFor="fullnametrust">
                                    Full Name Of TRUST*:
                                  </label>
                                  <input
                                    type="text"
                                    id="trustname"
                                    name="trustname"
                                    placeholder="Enter Full Name of Trust"
                                    value={formData.trustname}
                                    onChange={handleInputChange}
                                    required
                                  />

                                  {!formData.trustname && (
                                    <p style={{ color: "red" }}>
                                      {errors.trustname}
                                    </p>
                                  )}
                                </div>
                                <div className="form-field">
                                  <label htmlFor="shtrustregistered">
                                    Trust Registered
                                  </label>
                                  <select
                                    id="shtrustregistered"
                                    name="shtrustregistered"
                                    value={formData.shtrustregistered}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">Select Option</option>
                                    <option value="YES">Yes</option>
                                    <option value="NO">No</option>
                                  </select>
                                </div>
                                <div className="form-field">
                                  <label htmlFor="shtrusttypeid">
                                    Type of Trust
                                  </label>
                                  <select
                                    id="shtrusttypeid"
                                    name="shtrusttypeid"
                                    value={formData.shtrusttypeid}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">
                                      Select Type of Trust
                                    </option>
                                    {trustTypeList.map((typetrust) => (
                                      <option
                                        key={typetrust.TrustTypeID._text}
                                        value={typetrust.TrustTypeID._text}
                                        TrustType={typetrust.TrustType._text}
                                      >
                                        {typetrust.TrustType._text}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              </div>
                              <div className="form-row">
                                <div className="form-field">
                                  <label htmlFor="shjurisdictionoflaw">
                                    Jurisdiction of Law
                                  </label>
                                  <select
                                    id="shjurisdictionoflaw"
                                    name="shjurisdictionoflaw"
                                    value={formData.shjurisdictionoflaw}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="">
                                      Select Jurisdiction
                                    </option>
                                    {countryList.map((countries) => (
                                      <option
                                        key={countries.CountryID._text}
                                        value={countries.CUBF._text}
                                      >
                                        {countries.CountryName._text}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div className="form-field">
                                  <label htmlFor="shtrustregisteredaddress">
                                    Registered Address
                                  </label>
                                  <input
                                    type="text"
                                    id="shtrustregisteredaddress"
                                    name="shtrustregisteredaddress"
                                    placeholder="Enter Registered Address"
                                    value={formData.shtrustregisteredaddress}
                                    onChange={handleInputChange}
                                    required
                                  />
                                </div>
                                <div className="form-field">
                                  <label htmlFor="trustpercentage">
                                    % Shareholding
                                  </label>
                                  <input
                                    type="number"
                                    id="trustpercentage"
                                    name="trustpercentage"
                                    placeholder="Enter % Shareholding (e.g., -10)"
                                    value={formData.trustpercentage}
                                    onChange={(e) => {
                                      const value = Number(e.target.value); // Allow negative values
                                      setFormData({
                                        ...formData,
                                        trustpercentage: value,
                                      });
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
                                </div>
                              </div>
                              <div className="form-row">
                                <div className="form-field">
                                  <label htmlFor="shnameoftrustee">
                                    Name of Trustee
                                  </label>
                                  <input
                                    type="text"
                                    id="shnameoftrustee"
                                    name="shnameoftrustee"
                                    placeholder="Enter Name of Trustee"
                                    value={formData.shnameoftrustee}
                                    onChange={handleInputChange}
                                    required
                                  />
                                </div>
                                <div className="form-field">
                                  <label htmlFor="shtrusteetype">
                                    Trustee Type
                                  </label>
                                  <select
                                    id="shtrusteetype"
                                    name="shtrusteetype"
                                    value={formData.shtrusteetype}
                                    onChange={handleInputChange}
                                    required
                                  >
                                    <option value="0">
                                      Select Trustee Type
                                    </option>
                                    <option value="1">NATURAL PERSON</option>
                                    <option value="2">LEGAL ENTITIES</option>
                                  </select>
                                </div>
                              </div>
                            </>
                          )}
                        </>
                      )}{" "}
                      {formData.entityType && (
                        <button
                          type="button"
                          className="save-customer-btn"
                          onClick={() => {
                            handleSaveShareholder();
                          }}
                        >
                          Save Shareholder
                        </button>
                      )}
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
                      <div className="form-row">
                        <div className="form-field">
                          <label htmlFor="drfirstname">First Name*:</label>
                          <input
                            type="text"
                            id="drfirstname"
                            name="drfirstname"
                            placeholder="Enter First Name"
                            value={formData.drfirstname}
                            onChange={handleInputChange}
                            required
                          />
                          {!formData.drfirstname && (
                            <p style={{ color: "red" }}>{errors.drfirstname}</p>
                          )}
                        </div>
                        <div className="form-field">
                          <label htmlFor="drlastname">Last Name*:</label>
                          <input
                            type="text"
                            id="drlastname"
                            name="drlastname"
                            placeholder="Enter Last Name"
                            value={formData.drlastname}
                            onChange={handleInputChange}
                            required
                          />
                          {!formData.drlastname && (
                            <p style={{ color: "red" }}>{errors.drlastname}</p>
                          )}
                        </div>
                        <div className="form-field">
                          <label htmlFor="drcountryofresidence">
                            Country of Residence*:
                          </label>
                          <select
                            id="drcountryofresidence"
                            name="drcountryofresidence"
                            value={formData.drcountryofresidence}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Country</option>
                            {countryList.map((countries) => (
                              <option
                                key={countries.CountryID._text}
                                value={countries.CUBF._text}
                              >
                                {countries.CountryName._text}
                              </option>
                            ))}
                          </select>
                          {!formData.drcountryofresidence && (
                            <p style={{ color: "red" }}>
                              {errors.drcountryofresidence}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field">
                          <label htmlFor="drnationality">Nationality*:</label>
                          <select
                            id="drnationality"
                            name="drnationality"
                            value={formData.drnationality}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Nationality</option>
                            {countryList.map((countries) => (
                              <option
                                key={countries.CountryID._text}
                                value={countries.CUBF._text}
                              >
                                {countries.CountryName._text}
                              </option>
                            ))}
                          </select>
                          {!formData.drnationality && (
                            <p style={{ color: "red" }}>
                              {errors.drnationality}
                            </p>
                          )}
                        </div>
                        <div className="form-field">
                          <label htmlFor="drdateofbirth">Date of Birth*:</label>
                          <input
                            type="date"
                            id="drdateofbirth"
                            name="drdateofbirth"
                            value={formData.drdateofbirth}
                            onChange={handleInputChange}
                            required
                          />
                          {!formData.drdateofbirth && (
                            <p style={{ color: "red" }}>
                              {errors.drdateofbirth}
                            </p>
                          )}
                        </div>
                        <div className="form-field">
                          <label htmlFor="drphone">Phone*:</label>
                          <input
                            type="tel"
                            id="drphone"
                            name="drphone"
                            placeholder="Enter Phone Number"
                            value={formData.drphone}
                            onChange={handleInputChange}
                            // disabled
                            required
                          />
                          {!formData.drphone && (
                            <p style={{ color: "red" }}>{errors.drphone}</p>
                          )}
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field">
                          <label htmlFor="drplaceofbirth">Place of Birth</label>
                          <select
                            id="drplaceofbirth"
                            name="drplaceofbirth"
                            value={formData.drplaceofbirth}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Place of Birth</option>
                            {countryList.map((countries) => (
                              <option
                                key={countries.CountryID._text}
                                value={countries.CUBF._text}
                              >
                                {countries.CountryName._text}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="form-field">
                          <label htmlFor="dremail">Email</label>
                          <input
                            type="email"
                            id="dremail"
                            name="dremail"
                            placeholder="Enter Email"
                            value={formData.dremail}
                            onChange={handleInputChange}
                            // disabled
                            required
                          />
                        </div>
                        <div className="form-field">
                          <label htmlFor="draddress">Address</label>
                          <input
                            type="text"
                            id="draddress"
                            name="draddress"
                            placeholder="Enter Address"
                            value={formData.draddress}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field">
                          <label htmlFor="drcity">City*:</label>
                          <input
                            type="text"
                            id="drcity"
                            name="drcity"
                            placeholder="Enter City"
                            value={formData.drcity}
                            onChange={handleInputChange}
                            required
                          />
                          {!formData.drcity && (
                            <p style={{ color: "red" }}>{errors.drcity}</p>
                          )}
                        </div>
                        <div className="form-field">
                          <label htmlFor="droccupation">Occupation</label>
                          <select
                            id="droccupation"
                            name="droccupation"
                            value={formData.droccupation}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select Occupation</option>
                            {occupationList.map((occupation) => (
                              <option
                                key={occupation.CustTypeID_Child_SUB._text}
                                value={occupation.CustTypeID_Child_SUB._text}
                                CustTypeName_Child_SUB={
                                  occupation.CustTypeName_Child_SUB._text
                                }
                              >
                                {occupation.CustTypeName_Child_SUB._text}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="form-field">
                          <label htmlFor="drpep">PEP</label>
                          <select
                            id="drpep"
                            name="drpep"
                            value={formData.drpep}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Is the person a PEP?</option>
                            {pepList.map((peplist) => (
                              <option
                                ID={peplist.ID._text}
                                VALUE={peplist.VALUE._text}
                                isActive={peplist.isActive._text}
                              >
                                {peplist.VALUE._text}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="form-field">
                        <div style={{ display: "flex", gap: "20px" }}>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                            }}
                          >
                            <label htmlFor="drisdirector">
                              Is CEO/Manager Director?
                            </label>
                            <input
                              type="checkbox"
                              id="drisdirector"
                              name="drisdirector"
                              checked={formData.drisdirector}
                              onChange={handleCheckboxInputChange}
                              style={{
                                marginTop: "8px",
                                accentColor: colors.MAIN_COLOR,
                              }} // Optional spacing
                            />
                          </div>

                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                            }}
                          >
                            <label htmlFor="drisrepresent">
                              Is Representative?
                            </label>
                            <input
                              type="checkbox"
                              id="drisrepresent"
                              name="drisrepresent"
                              checked={formData.drisrepresent}
                              onChange={handleCheckboxInputChange}
                              style={{
                                marginTop: "8px",
                                accentColor: colors.MAIN_COLOR,
                              }} // Optional spacing
                            />
                          </div>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field">
                          <label htmlFor="drdualnationality">
                            Dual Nationality
                          </label>
                          <select
                            id="drdualnationality"
                            name="drdualnationality"
                            value={formData.drdualnationality}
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
                            {countryList.map((countries) => (
                              <option
                                key={countries.CountryID._text}
                                value={countries.CUBF._text}
                              >
                                {countries.CountryName._text}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="form-field">
                          {/* ID Type Dropdown */}
                          <label htmlFor="dridtype">ID Type</label>
                          <select
                            id="dridtype"
                            name="dridtype"
                            value={formData.dridtype}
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
                            {trIdentifiertypeINDList.map((idTypes) => (
                              <option
                                key={idTypes.ROW_ID._text}
                                value={idTypes.ROW_ID._text}
                                data-id-type={idTypes.IDType._text}
                              >
                                {idTypes.IDType._text}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field">
                          {/* Number Input Field */}
                          <label htmlFor="dridnumber">Number</label>
                          <input
                            type="text"
                            id="dridnumber"
                            name="dridnumber"
                            placeholder="Enter ID Number"
                            value={formData.dridnumber}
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
                        <div className="form-field">
                          {/* ID Expiry Datepicker */}
                          <label htmlFor="dridexpirydate">ID Expiry</label>
                          <input
                            type="date"
                            id="dridexpirydate"
                            name="dridexpirydate"
                            value={formData.dridexpirydate}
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
                        <div className="form-field">
                          {/* ID Place of Issue Dropdown */}
                          <label htmlFor="dridplaceofissue">
                            ID Place of Issue
                          </label>
                          <select
                            id="dridplaceofissue"
                            name="dridplaceofissue"
                            value={formData.dridplaceofissue}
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
                            {countryList.map((countries) => (
                              <option
                                key={countries.CountryID._text}
                                value={countries.CUBF._text}
                              >
                                {countries.CountryName._text}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="save-customer-btn"
                        onClick={handleDirectors}
                      >
                        {loading ? "Saving..." : "Save Director"}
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
                    <span className="arrow">
                      {isBankDetCollapsed ? "▼" : "▲"}
                    </span>
                  </h3>
                  {!isBankDetCollapsed && (
                    <>
                      <label htmlFor="bankname">Bank Name*:</label>
                      <input
                        type="text"
                        id="bankname"
                        name="bankname"
                        placeholder="Enter Bank Name"
                        value={formData.bankname} // Update this based on your response or formData
                        onChange={handleInputChange}
                        required
                      />
                      {!formData.bankname && (
                        <p style={{ color: "red" }}>{errors.bankname}</p>
                      )}

                      <label htmlFor="bankacctype">Account Type*:</label>
                      <select
                        id="bankacctype"
                        name="bankacctype"
                        value={formData.bankacctype} // Update this based on your state
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select Account Type</option>
                        <option value="1">Call</option>
                        <option value="2">Fixed</option>
                        <option value="3">Current</option>
                      </select>
                      {!formData.bankacctype && (
                        <p style={{ color: "red" }}>{errors.bankacctype}</p>
                      )}
                      <label htmlFor="bankcurrency">Currency*:</label>
                      <select
                        id="bankcurrency"
                        name="bankcurrency"
                        value={formData.bankcurrency} // Update this based on your state
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select Currency</option>
                        {trCurrencyList.map((currencyList) => (
                          <option
                            CurrencyID={currencyList.CurrencyID._text}
                            CurrencyShortName={
                              currencyList.CurrencyShortName._text
                            }
                            CurrencyName={currencyList.CurrencyName._text}
                          >
                            {currencyList.CurrencyShortName._text}
                          </option>
                        ))}
                      </select>
                      {!formData.bankcurrency && (
                        <p style={{ color: "red" }}>{errors.bankcurrency}</p>
                      )}
                      <label htmlFor="bankaccdetails">
                        Bank Account Details*:
                      </label>
                      <input
                        type="text"
                        id="bankaccdetails"
                        name="bankaccdetails"
                        placeholder="Enter Bank Account Details"
                        value={formData.bankaccdetails} // Update this based on your state
                        onChange={handleInputChange}
                        required
                      />
                      {!formData.bankaccdetails && (
                        <p style={{ color: "red" }}>{errors.bankaccdetails}</p>
                      )}
                      <label htmlFor="bankaccnumber">Account Number*:</label>
                      <input
                        type="text"
                        id="bankaccnumber"
                        name="bankaccnumber"
                        placeholder="Enter Account Number"
                        value={formData.bankaccnumber} // Update this based on your state
                        onChange={handleInputChange}
                        required
                      />
                      {!formData.bankaccnumber && (
                        <p style={{ color: "red" }}>{errors.bankaccnumber}</p>
                      )}
                      <label htmlFor="bankiban">IBAN*:</label>
                      <input
                        type="text"
                        id="bankiban"
                        name="bankiban"
                        placeholder="Enter IBAN"
                        value={formData.bankiban} // Update this based on your state
                        onChange={handleInputChange}
                        required
                      />
                      {!formData.bankiban && (
                        <p style={{ color: "red" }}>{errors.bankiban}</p>
                      )}
                      <label htmlFor="bankswift">SWIFT/BIC*:</label>
                      <input
                        type="text"
                        id="bankswift"
                        name="bankswift"
                        placeholder="Enter SWIFT/BIC"
                        value={formData.bankswift} // Update this based on your state
                        onChange={handleInputChange}
                        required
                      />
                      {!formData.bankswift && (
                        <p style={{ color: "red" }}>{errors.bankswift}</p>
                      )}
                      <label htmlFor="bankmodesignatory">
                        Mode of Signatory*:
                      </label>
                      <select
                        id="bankmodesignatory"
                        name="bankmodesignatory"
                        value={formData.bankmodesignatory} // Update this based on your state
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select Mode of Signatory</option>
                        {modeOfSignatoryList.map(
                          (signatoryMode) => (
                            console.log("f@@@@@", signatoryMode),
                            (
                              <option
                                key={signatoryMode.LOV_ID._text}
                                value={signatoryMode.LOV_ID._text}
                              >
                                {signatoryMode.Title._text}
                              </option>
                            )
                          )
                        )}
                      </select>
                      {!formData.bankmodesignatory && (
                        <p style={{ color: "red" }}>
                          {errors.bankmodesignatory}
                        </p>
                      )}
                      <label htmlFor="bankinernetbanking">
                        Internet Banking*:
                      </label>
                      <select
                        id="bankinernetbanking"
                        name="bankinernetbanking"
                        value={formData.bankinernetbanking} // Update this based on your state
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select Internet Banking Option</option>
                        <option value="YES">Yes</option>
                        <option value="NO">NO</option>
                      </select>
                      {!formData.bankinernetbanking && (
                        <p style={{ color: "red" }}>
                          {errors.bankinernetbanking}
                        </p>
                      )}
                      <label htmlFor="banksignatories">Bank Signature*:</label>
                      <select
                        id="banksignatories"
                        name="banksignatories"
                        value={formData.banksignatories} // Update this based on your state
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select Bank Signature Option</option>
                        {bankSignatoryList.map((signatoryBank) => (
                          <option
                            key={signatoryBank.LOV_ID._text}
                            value={signatoryBank.LOV_ID._text}
                          >
                            {signatoryBank.Title._text}
                          </option>
                        ))}
                      </select>
                      {!formData.banksignatories && (
                        <p style={{ color: "red" }}>{errors.banksignatories}</p>
                      )}
                      <button
                        type="button"
                        className="save-customer-btn"
                        onClick={handleBankSave}
                      >
                        Save Bank
                      </button>
                    </>
                  )}{" "}
                </div>
              ) : (
                <div className="step completion-message">
                  <p className="message-text">
                    You have successfully completed the process. Please click
                    <span className="highlight"> "Complete" </span> to proceed
                    to the next step.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
        <div className="button-container">
          {step > 1 && step < 5 && (
            <button className="prev-button" onClick={handlePreviousStep}>
              <img
                src={require("../../assets/images/previousbtn.png")} // replace with your image path
                alt="Previous"
                className="button-image"
              />
              {/* Previous */}
            </button>
          )}

          {step < 5 ? (
            <button className="next-button" onClick={handleNextStep}>
              <img
                src={require("../../assets/images/nextbtn.png")} // replace with your image path
                alt="Previous"
                className="button-image"
              />
            </button>
          ) : (
            <button className="complete-button" onClick={handleComplete}>
              Complete
            </button>
          )}
        </div>
        <Toaster position="top-center" /> {/* Toast position */}
      </div>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    userDetail: state.USER_DETAIL,
  };
};

export default connect(mapStateToProps)(PersonalInformation);
