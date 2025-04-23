import React, { useContext, useEffect, useRef, useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import "./KycProcess.css";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import {
  GET_COMP_N_CUSTOMER_DETAILSAPI,
  GET_CUSTOMER_KYC_QUESTIONS_E_KYCAPI,
  GET_DueDiligenceTypes_E_KYCAPI,
  GET_KYC_REALATIONSAPI,
  UPDATE_KYC_STATUSAPI,
  SAVE_CUSTOMER_KYC_ANSWERS_E_KYCAPI,
  SAVE_DOCUMENT_E_KYCAPI,
} from "../../stores/apicalls";
import LoadingSpinner from "../../components/LoadingSpinner";

import { dateFormat } from "../../utils/util";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../Contexts/AuthContext";

const KycProcess = () => {
  const [currentNote, setCurrentNote] = useState("");
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [kycQuestions, setKYCQuestions] = useState([]);
  const [companyDetails, setCompanyDetails] = useState({});
  const [customerDetails, setCustomerDetails] = useState({});
  const [base64String, setBase64String] = useState("");
  const [radioValue, setRadioValue] = useState({});
  const [categoryGID, setCategoryGID] = useState("");
  const [questionGID, setQuestionGID] = useState("");
  const [questionText, setQuestionText] = useState("");
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRelationsOpen, setRelationsOpen] = useState(false);
  const [previousRbaScore, setPreviousRbaScore] = useState(null);
  const [isKYCOpen, setKYCOpen] = useState(true);
  const [questionState, setQuestionState] = useState({});
  const [isNotesModalOpen, setNotesModalOpen] = useState(false);
  const [currentQuestionGID, setCurrentQuestionGID] = useState(null);
  const [relationsData, setRelationsData] = useState([]);
  const [questionNotes, setQuestionNotes] = useState({});
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);
  const [documentNo, setDocumentNo] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [issueDate, setIssueDate] = useState("");

  const [expiryDateChecked, setExpiryDateChecked] = useState(true);
  const [documentDetails, setDocumentDetails] = useState("");
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const [remarks, setRemarks] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [dueDiligenceType, setDueDiligenceType] = useState("");
  const [customerGid, setCustomerGid] = useState(null);
  const [companyGid, setCompanyGid] = useState(null);
  const [agentGid, setAgentGid] = useState(null);
  const [selectedReferenceGid, setSelectedReferenceGid] = useState(null);
  const [selectedRefTypeID, setSelectedRefTypeID] = useState(null);

  useEffect(() => {
    const readAndSetParams = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const id = urlParams.get("ID"); // '3917bb01-df4f-4136-ae4e-973abf6ff1fc'
      setLoading(true);
      if (id) {
        // Split the ID string into parts using '?' if the format is correct
        const idParts = id.split("?");

        if (idParts.length === 3) {
          const customerGid = idParts[0]; // '3917bb01-df4f-4136-ae4e-973abf6ff1fc'
          const companyGid = idParts[1]; // '5c7307e8-ac05-4ee9-9d00-08b0176414f1fc'
          const agentGid = idParts[2]; // '32331E2F-006A-40C4-9D86-45511B5775BE'
         
          console.log("Customer GID:", customerGid);
          console.log("Company GID:", companyGid);
          console.log("Agent GID:", agentGid);

          setCustomerGid(customerGid);
          setCompanyGid(companyGid);
          setAgentGid(agentGid);
        } else {
          console.error(
            "ID parameter is not in the expected format with 3 parts."
          );
          navigate("/error"); // Navigate to error page
        }
      } else {
        console.error("ID parameter is missing from the URL");
        setLoading(false);
        navigate("/error"); // Navigate to error page
      }
    };

    readAndSetParams();
  }, [setCustomerGid, setCompanyGid, setAgentGid, navigate]);

  // Trigger API calls only when all necessary GIDs are available
  useEffect(() => {
    if (customerGid && companyGid && agentGid) {
      setLoading(true);
      console.log("Triggering API calls...");
      fetchCompanyDetails();
      fetchDiligenceType();
      KYC_REALATIONSAPIfunc();
    }
  }, [customerGid, companyGid, agentGid]); // Dependencies ensure API calls are triggered only after the state is updated
  useEffect(() => {
    if (customerDetails?.rbaScoreParameter !== previousRbaScore) {
      setPreviousRbaScore(customerDetails?.rbaScoreParameter);
      console.log("RBA SCORE:", customerDetails?.rbaScoreParameter);

      switch (customerDetails?.rbaScoreParameter) {
        case "HIGH RISK":
          handleSaveReview(3);
          setDueDiligenceType(3);
          break;
        case "MEDIUM HIGH RISK":
          handleSaveReview(1);
          setDueDiligenceType(1);
          break;
        default:
          handleSaveReview(2);
          setDueDiligenceType(2);
      }
    }
  }, [customerDetails, previousRbaScore]);

  const fetchCompanyDetails = async () => {
    const body = {
      E_KYC_KEY: "D8B08F37-2DEA-4A41-922E-CD815F6B6B70",
      L_CUSTOMER_GID: customerGid,
      COMPANY_GID: companyGid,
      AGENT_GID: agentGid,
      Body: "",
    };

    try {
      await GET_COMP_N_CUSTOMER_DETAILSAPI(
        body,
        COMP_N_CUSTOMER_DETAILSAPIResponse
      );
    } catch (error) {
      console.error("Error fetching company details:", error);
    }
  };
  // const COMP_N_CUSTOMER_DETAILSAPIResponse = (response) => {
  //   console.log("COMP_N_CUSTOMER_DETAILSAPIResponse:", response);

  //   if (!response?.success) {
  //     console.error("API call failed or returned success:false");
  //     navigate("/error"); // Navigate to error page
  //     return;
  //   }

  //   const children = response.responseBody?.children;
  //   if (!children || !Array.isArray(children)) {
  //     console.error("Invalid response structure: Missing 'children'");
  //     navigate("/error"); // Navigate to error page
  //     return;
  //   }

  //   try {
  //     const isErrorMessage = children[1]?.value === "true";
  //     const message = children[2]?.value || "No message available";

  //     if (isErrorMessage) {
  //       console.error(`Error: ${message}`);
  //       navigate("/error"); // Navigate to error page
  //       return;
  //     } else {
  //       console.log(`Success: ${message}`);
  //     }

  //     // Check if children[17]?.value is "4", otherwise navigate to error page
  //     const currentKYCStatus = children[17]?.value;
  //     console.log("KYC Status:", currentKYCStatus);

  //     if (currentKYCStatus !== "4") {
  //       console.error("Invalid status value. Navigating to error page...");
  //       navigate("/error");
  //       return;
  //     }

  //     // Prepare company details
  //     const companyDetails = {
  //       companyName: children[4]?.value || "N/A",
  //       companyCode: children[5]?.value || "N/A",
  //       companyGID: children[6]?.value || "N/A",
  //       agentGID: children[7]?.value || "N/A",
  //       registrationExpiry: children[8]?.value || "N/A",
  //       companyEmail: children[9]?.value || "N/A",
  //       companyPhone: children[10]?.value || "N/A",
  //       companyCountry: children[11]?.value || "N/A",
  //       companyState: children[12]?.value || "N/A",
  //       companyLogoURL: children[14]?.value || "N/A",
  //       kycstatusid: currentKYCStatus === "4" ? "5" : currentKYCStatus, // Update status if necessary
  //       kycstatus: children[18]?.value || "N/A",
  //     };

  //     // Prepare customer details
  //     const customerDetails = {
  //       fullName: children[19]?.children?.[0]?.value || "N/A",
  //       legalName: children[19]?.children?.[1]?.value || "N/A",
  //       lastName: children[19]?.children?.[2]?.value || "N/A",
  //       dateOfIncorporation: children[19]?.children?.[3]?.value || "N/A",
  //       licenseType: children[19]?.children?.[4]?.value || "N/A",
  //       licenseNumber: children[19]?.children?.[5]?.value || "N/A",
  //       phone: children[19]?.children?.[6]?.value || "N/A",
  //       email: children[19]?.children?.[7]?.value || "N/A",
  //       registeredOfficeAddress: children[19]?.children?.[8]?.value || "N/A",
  //       referenceTypeID: children[19]?.children?.[9]?.value || "N/A",
  //       referenceName: children[19]?.children?.[10]?.value || "N/A",
  //       entityTypeID: children[19]?.children?.[11]?.value || "N/A",
  //       entityType: children[19]?.children?.[12]?.value || "N/A",
  //       kycStatus: children[19]?.children?.[13]?.value || "N/A",
  //       referenceGID: children[19]?.children?.[14]?.value || "N/A",
  //       customerGID: children[19]?.children?.[15]?.value || "N/A",
  //       rbaScoreParameter: children[19]?.children?.[16]?.value || "N/A",
  //       kycstatusid: currentKYCStatus,
  //     };

  //     console.log("Company Details:", companyDetails);
  //     console.log("Customer Details:", customerDetails);

  //     // Set state or process further
  //     setCompanyDetails(companyDetails);
  //     setCustomerDetails(customerDetails);
  //   } catch (error) {
  //     console.error("Error processing response:", error);
  //     navigate("/error"); // Navigate to error page
  //   }
  // };

  const COMP_N_CUSTOMER_DETAILSAPIResponse = (response) => {
    console.log("COMP_N_CUSTOMER_DETAILSAPIResponse:", response);

    if (!response?.success) {
      console.error("API call failed or returned success:false");
      setLoading(false);
      navigate("/error"); // Navigate to error page
      return;
    }

    const children = response.responseBody?.children;
    if (!children || !Array.isArray(children)) {
      console.error("Invalid response structure: Missing 'children'");
      navigate("/error"); // Navigate to error page
      return;
    }

    try {
      const isErrorMessage = children[1]?.value === "true";
      const message = children[2]?.value || "No message available";

      if (isErrorMessage) {
        console.error(`Error: ${message}`);
        navigate("/error"); // Navigate to error page
        return;
      } else {
        setLoading(false);
        console.log(`Success: ${message}`);
      }

      // Check if children[17]?.value is "4", otherwise navigate to error page
      console.log("KYC Status:", children[17]?.value);

      if (children[17]?.value !== "4") {
        console.error("Invalid status value. Navigating to error page...");
        navigate("/error");
        return;
      }

      const companyDetails = {
        companyName: children[4]?.value || "N/A",
        companyCode: children[5]?.value || "N/A",
        companyGID: children[6]?.value || "N/A",
        agentGID: children[7]?.value || "N/A",
        registrationExpiry: children[8]?.value || "N/A",
        companyEmail: children[9]?.value || "N/A",
        companyPhone: children[10]?.value || "N/A",
        companyCountry: children[11]?.value || "N/A",
        companyState: children[12]?.value || "N/A",
        companyLogoURL: children[14]?.value || "N/A",
        kycstatusid: children[17]?.value || "N/A",
        kycstatus: children[18]?.value || "N/A",
      };

      const customerDetails = {
        fullName: children[19]?.children?.[0]?.value || "N/A",
        legalName: children[19]?.children?.[1]?.value || "N/A",
        lastName: children[19]?.children?.[2]?.value || "N/A",
        dateOfIncorporation: children[19]?.children?.[3]?.value || "N/A",
        licenseType: children[19]?.children?.[4]?.value || "N/A",
        licenseNumber: children[19]?.children?.[5]?.value || "N/A",
        phone: children[19]?.children?.[6]?.value || "N/A",
        email: children[19]?.children?.[7]?.value || "N/A",
        registeredOfficeAddress: children[19]?.children?.[8]?.value || "N/A",
        referenceTypeID: children[19]?.children?.[9]?.value || "N/A",
        referenceName: children[19]?.children?.[10]?.value || "N/A",
        entityTypeID: children[19]?.children?.[11]?.value || "N/A",
        entityType: children[19]?.children?.[12]?.value || "N/A",
        kycStatus: children[19]?.children?.[13]?.value || "N/A",
        referenceGID: children[19]?.children?.[14]?.value || "N/A",
        customerGID: children[19]?.children?.[15]?.value || "N/A",
        rbaScoreParameter: children[19]?.children?.[16]?.value || "N/A",
        kycstatusid: children[17]?.value || "N/A",
        kycstatus: children[18]?.value || "N/A",
      };

      console.log("Company Details:", companyDetails);
      console.log("Customer Details:", customerDetails);

      // Set state or process further
      setCompanyDetails(companyDetails);
      setCustomerDetails(customerDetails);
      setLoading(false);
    } catch (error) {
      console.error("Error processing response:", error);
      setLoading(false);
      navigate("/error"); // Navigate to error page
    }
  };

  const updatekycstatusapiFunc = async () => {
    console.log("updatekycstatusapiFunc", companyDetails);
    console.log("updatekycstatusapiFunc", companyDetails.kycstatusid);

    const body = {
      E_KYC_KEY: "D8B08F37-2DEA-4A41-922E-CD815F6B6B70",
      KYC_STATUS_ID: companyDetails.kycstatusid,
      L_CUSTOMER_GID: customerGid,
      COMPANY_GID: companyGid,
      AGENT_GID: agentGid,
      Body: "",
    };

    try {
      await UPDATE_KYC_STATUSAPI(body, updatekycstatusapiFuncResponse);
    } catch (error) {
      console.error("Error fetching company details:", error);
    }
  };
  const updatekycstatusapiFuncResponse = (response) => {
    console.log("COMP_N_CUSTOMER_DETAILSAPIResponse:", response);

    if (!response?.success) {
      console.error("API call failed or returned success:false");
      navigate("/error"); // Navigate to error page
      return;
    }

    const children = response.responseBody?.children;
    if (!children || !Array.isArray(children)) {
      console.error("Invalid response structure: Missing 'children'");
      navigate("/error"); // Navigate to error page
      return;
    }
  };
  const fetchDiligenceType = async (companyId) => {
    const body = {
      E_KYC_KEY: "D8B08F37-2DEA-4A41-922E-CD815F6B6B70",
      Body: "",
    };

    try {
      await GET_DueDiligenceTypes_E_KYCAPI(
        body,
        DueDiligenceTypes_E_KYCAPIResponse
      );
    } catch (error) {
      console.error("Error fetching company details:", error);
      // setIsIdAvailable(false);
    }
  };
  const DueDiligenceTypes_E_KYCAPIResponse = (response) => {
    console.log("DueDiligenceTypes_E_KYCAPIResponse:", response);

    if (!response.success) {
      console.error("API call failed.");
      return;
    }

    const { children } = response.responseBody;
    const isErrorMessage = children[1]?.value === "true";
    const message = children[2]?.value || "No message available";
    const objItemsChildren = children[4]?.children || [];

    console.log("@children:", children);

    if (isErrorMessage) {
      console.error(`Error: ${message}`);
      return;
    }
    console.log("objItemsChildren", objItemsChildren);

    // Extract dropdown list data
    const dropdownOptions = objItemsChildren
      .map((item) => {
        const field1 = item.children.find(
          (child) => child.name === "Field1"
        )?.value;
        const Id = item.children.find((child) => child.name === "Id")?.value;

        if (field1 && Id) {
          return { field1: field1, id: Id };
        }
        return null; // Filter out invalid items
      })
      .filter(Boolean); // Remove null values

    console.log("Dropdown Options:", dropdownOptions);
    setDropdownOptions(dropdownOptions);
    // Example usage: Populate dropdown or update state
    return dropdownOptions;
  };

  const KYC_REALATIONSAPIfunc = async (companyId) => {
    const body = {
      E_KYC_KEY: "D8B08F37-2DEA-4A41-922E-CD815F6B6B70",
      L_CUSTOMER_GID: customerGid,
      COMPANY_GID: companyGid,
      AGENT_GID: agentGid,
      isOnlyRemaining: "false",
      Body: "",
    };

    try {
      await GET_KYC_REALATIONSAPI(body, GET_KYC_REALATIONSAPIResponse);
    } catch (error) {
      console.error("Error fetching company details:", error);
    }
  };
  const GET_KYC_REALATIONSAPIResponse = (response) => {
    console.log("API Response:", response.responseBody.children);

    try {
      // Access the node containing LovReference entries
      const objRefsNode = response.responseBody.children[4]?.children || [];
      setLoading(false);
      if (!objRefsNode.length) {
        // If no data, set an empty message
        setLoading(false);
        setRelationsData("No Data Available");
        return;
      }

      // Key map for renaming fields
      const keyMap = {
        FULL_NAME: "fullName",
        LEGAL_NAME: "legalName",
        LAST_NAME: "lastName",
        DATE_OF_INCORPORATION: "dateOfIncorporation",
        LICENSE_TYPE: "licenseType",
        LICENSE_NUMBER: "licenseNumber",
        PHONE: "phone",
        EMAIL: "email",
        REGISTERED_OFFICE_ADDRESS: "registeredOfficeAddress",
        REF_TYP_ID: "refTypId",
        REF_NAME: "refName",
        ENTITY_TYPE: "entityType",
        KYC_STATUS: "kycStatus",
        REFERENCE_GID: "referenceGid",
        CUSTOMER_GID: "customerGid",
        RBA_SCORE_PARAMETER: "rbaScoreParameter",
      };

      // Process each LovReference
      const relationsList = objRefsNode.map((lovReference) => {
        const lovData = {};

        // Extract children of the LovReference and map to desired format
        lovReference.children.forEach((child) => {
          const key = keyMap[child.name]; // Map field name to desired key
          if (key) {
            lovData[key] = child.value || ""; // Use value or fallback
          }
        });

        return lovData;
      });

      console.log("Extracted Relations List:", relationsList);

      // Update state with the processed list
      setRelationsData(relationsList);
    } catch (error) {
      console.error("Error processing KYC data:", error);

      // Set fallback message on error
      setRelationsData("No Data Available");
    }
  };

  // const GET_KYC_REALATIONSAPIResponse = (response) => {
  //   console.log("resp@@@@@@ff", response.responseBody.children);
  //   console.log(
  //     "resp@@@@@@",
  //     response.responseBody.children[4]?.children[0]?.children
  //   );

  //   try {
  //     const objRefsNode =
  //       response.responseBody.children[4]?.children[0]?.children || [];

  //     if (!objRefsNode.length) {
  //       // If no data, set an empty message state
  //       setRelationsData("No Data Available");
  //       return;
  //     }

  //     // Mapping the names to a single object
  //     const keyMap = {
  //       FULL_NAME: "fullName",
  //       LEGAL_NAME: "legalName",
  //       LAST_NAME: "lastName",
  //       DATE_OF_INCORPORATION: "dateOfIncorporation",
  //       LICENSE_TYPE: "licenseType",
  //       LICENSE_NUMBER: "licenseNumber",
  //       PHONE: "phone",
  //       EMAIL: "email",
  //       REGISTERED_OFFICE_ADDRESS: "registeredOfficeAddress",
  //       REF_TYP_ID: "refTypId",
  //       REF_NAME: "refName",
  //       ENTITY_TYPE: "entityType",
  //       KYC_STATUS: "kycStatus",
  //       REFERENCE_GID: "referenceGid",
  //       CUSTOMER_GID: "customerGid",
  //       RBA_SCORE_PARAMETER: "rbaScoreParameter",
  //     };

  //     // Build the relations data object
  //     const relationsData = objRefsNode.reduce((acc, item) => {
  //       const key = keyMap[item.name]; // Map the name to a desired key
  //       if (key) {
  //         acc[key] = item.value || "No Data"; // Use value or fallback to "No Data"
  //       }
  //       return acc;
  //     }, {});

  //     console.log("RelationsData:", relationsData);
  //     setRelationsData(relationsData);
  //   } catch (error) {
  //     console.error("Error processing KYC data:", error);
  //     setRelationsData("No Data Available"); // Handle error gracefully
  //   }
  // };

  const customerKycQuest = async (selectedId, dueDiligenceType) => {
    const body = {
      E_KYC_KEY: "D8B08F37-2DEA-4A41-922E-CD815F6B6B70",
      nDueDiligenceType: selectedId,
      nEntity: customerDetails.entityTypeID,
      REF_TYP_ID: selectedRefTypeID
        ? selectedRefTypeID
        : customerDetails?.referenceTypeID,
      REFERENCE_GID: selectedReferenceGid ? selectedReferenceGid : customerGid,
      L_CUSTOMER_GID: customerGid,
      COMPANY_GID: companyGid,
      AGENT_GID: agentGid,
      Body: "",
    };

    try {
      await GET_CUSTOMER_KYC_QUESTIONS_E_KYCAPI(
        body,
        GET_CUSTOMER_KYC_QUESTIONS_E_KYCAPIResponse
      );
    } catch (error) {
      console.error("Error fetching company details:", error);
      // setIsIdAvailable(false);
    }
  };

  const GET_CUSTOMER_KYC_QUESTIONS_E_KYCAPIResponse = (response) => {
    console.log("GET_CUSTOMER_KYC_QUESTIONS_E_KYCAPIResponse:", response);

    if (!response?.success) {
      console.error("API call failed.");
      return;
    }

    const children = response.responseBody?.children || [];
    if (!children.length) {
      console.error("Invalid or missing response body children.");
      return;
    }

    const isErrorMessage = children[1]?.value === "true";
    const message = children[2]?.value || "No message available";
    console.log("response.responseBody", response.responseBody);

    if (isErrorMessage) {
      console.error(`Error: ${message}`);
      return;
    }

    // Extracting `kycQstns` data
    const kycQuestions =
      children.find((child) => child.name === "kycQstns")?.children || [];

    if (!kycQuestions.length) {
      console.error("No KYC questions available.");
      return;
    }

    const parsedData = kycQuestions
      .map((category) => {
        const categoryGID = category.children?.find(
          (child) => child.name === "CategoryGID"
        )?.value;
        const categoryName = category.children?.find(
          (child) => child.name === "Category"
        )?.value;

        if (!categoryGID || !categoryName) {
          console.warn(
            "Missing categoryGID or categoryName in category:",
            category
          );
          return null;
        }

        const questionDetails = category.children
          ?.filter((child) => child.name === "KYCQstnDetails")
          .map((question) => {
            const questionGID = question.children?.find(
              (child) => child.name === "QuestionGID"
            )?.value;
            const questionText = question.children?.find(
              (child) => child.name === "Question"
            )?.value;

            if (!questionGID || !questionText) {
              console.warn(
                "Missing questionGID or questionText in question:",
                question
              );
              return null;
            }

            return {
              questionGID,
              questionText,
            };
          })
          .filter(Boolean); // Remove null values from invalid questions

        if (!questionDetails.length) {
          console.warn("No valid question details for category:", categoryName);
        }

        console.log("Quest5", questionDetails);

        // Only set states if all required data is valid
        if (questionDetails.length) {
          setQuestionText(questionDetails[0].questionText); // Example: Using the first question's text
          setCategoryName(categoryName);
          setQuestionGID(questionDetails[0].questionGID);
          setCategoryGID(categoryGID);
        }

        return {
          categoryGID,
          categoryName,
          questionDetails,
        };
      })
      .filter(Boolean); // Remove null values from invalid categories

    if (!parsedData.length) {
      console.error("No valid parsed KYC questions data.");
      return;
    }

    console.log("Parsed KYC Questions Data:", parsedData);

    // Example usage: Populate a dropdown or update state
    setKYCQuestions(parsedData); // Uncomment if using React state
  };

  const saveQuestionskyc = async (questionNotes) => {
    console.log("questionNotes", questionNotes);

    const categoriesData = kycQuestions.map((category) => {
      const questions = category.questionDetails.map((question) => {
        const key = `${category.categoryGID}-${question.questionGID}`;
        const radioAnswer = radioValue[key] || "NA";

        return {
          QuestionGID: question.questionGID,
          Question: question.questionText,
          Yes: radioAnswer === "Yes",
          No: radioAnswer === "No",
          NA: radioAnswer === "NA",
          Notes: questionNotes[question.questionGID] || "",
        };
      });

      return {
        CategoryGID: category.categoryGID,
        Category: category.categoryName,
        questions: questions,
      };
    });

    console.log("categoriesData:", categoriesData);
    console.log("dueDiligenceType@@@", dueDiligenceType);

    let referenceGidToUse = customerGid;
    let incompleteRelationsExist = false;

    // If a relation is selected, prioritize it
    if (selectedReferenceGid) {
      referenceGidToUse = selectedReferenceGid;
      console.log(
        "Selected relation detected. Proceeding with:",
        referenceGidToUse
      );
    } else if (Array.isArray(relationsData) && relationsData.length > 0) {
      // Check for incomplete relations
      const incompleteRelation = relationsData.find(
        (relation) => relation.kycStatus !== "COMPLETE"
      );

      if (incompleteRelation) {
        console.log("Incomplete relation detected:", incompleteRelation);
        incompleteRelationsExist = true;

        setLoading(false);
        toast.error(
          "Please complete all incomplete relations before submitting KYC.",
          { position: "top-right" }
        );
        return; // Exit early
      } else {
        console.log("All relations are complete, proceeding.");
      }
    } else {
      console.log(
        "No relations data provided, proceeding with customerGid only."
      );
    }

    if (!incompleteRelationsExist) {
      referenceGidToUse = selectedReferenceGid || customerGid;
    }

    const body = {
      E_KYC_KEY: "D8B08F37-2DEA-4A41-922E-CD815F6B6B70",
      nDueDiligenceType: dueDiligenceType,
      nEntity: customerDetails.entityTypeID,
      REF_TYP_ID: selectedRefTypeID || customerDetails?.referenceTypeID,
      REFERENCE_GID: referenceGidToUse,
      L_CUSTOMER_GID: customerGid,
      COMPANY_GID: companyGid,
      AGENT_GID: agentGid,
      kycQstns: categoriesData,
    };

    const missingFields = [];
    if (!body.nDueDiligenceType) missingFields.push("Due Diligence Type");
    if (!body.REFERENCE_GID) missingFields.push("Reference GID");
    if (!body.L_CUSTOMER_GID) missingFields.push("Customer GID");
    if (!body.COMPANY_GID) missingFields.push("Company GID");
    if (!body.AGENT_GID) missingFields.push("Agent GID");
    if (categoriesData.length === 0) missingFields.push("KYC Questions");

    if (missingFields.length > 0) {
      setLoading(false);
      toast.error(`Missing fields: ${missingFields.join(", ")}`, {
        position: "top-right",
      });
      return;
    }

    try {
      await SAVE_CUSTOMER_KYC_ANSWERS_E_KYCAPI(body, (response) => {
        console.log("API Response:", response);
        setLoading(false);

        // Check if `customerGid` was used in the last call
        if (referenceGidToUse === customerGid) {
          setShowSuccess(true); // Update the state to show success message
        }
        toast.success("KYC answers saved successfully!", {
          position: "top-right",
        });
      });
    } catch (error) {
      console.error("Error saving KYC answers:", error);
      setLoading(false);
      toast.error(
        "An error occurred while saving the KYC answers. Please try again.",
        { position: "top-right" }
      );
    }
  };
  const saveDocumentkyc = async (companyId) => {
    setLoading(true);
    if (
      !documentNo ||
      // !issueDate ||
      // !expiryDate ||
      !documentDetails ||
      !remarks ||
      !selectedFile
    ) {
      setLoading(false);
      toast.error("Please fill in all required fields and upload a file.", {
        position: "top",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      return;
    }

    const body = {
      E_KYC_KEY: "D8B08F37-2DEA-4A41-922E-CD815F6B6B70",
      CUSTOMER_GID: customerGid,
      Document_NO: documentNo,
      Document_issue_Date: dateFormat(issueDate),
      Document_expiry_Date: dateFormat(expiryDate),
      doc_MASTER_DETAILS: documentDetails,
      remarks: remarks,
      doc_name: selectedFile.name,
      doc_Byte: "",
      doc_Base64: base64String,
      Body: "",
    };

    try {
      // Make API call
      setLoading(true);
      await SAVE_DOCUMENT_E_KYCAPI(body, SAVE_DOCUMENT_E_KYCAPIResponse);
    } catch (error) {
      console.error("Error saving document:", error);
      setLoading(false);
      toast.error(
        "An error occurred while saving the document. Please try again.",
        {
          position: "top-right",
        }
      );
    }
  };

  const SAVE_DOCUMENT_E_KYCAPIResponse = (response) => {
    console.log("SAVE_DOCUMENT_E_KYCAPIResponse:", response);

    // Check if response.success is false
    if (!response.success) {
      setLoading(false);
      toast.error("Failed to save the document. Please try again.", {
        position: "top-right",
      });
      return;
    }

    // Accessing the necessary response data from XML structure
    const { children } = response.responseBody;

    // Extracting the error flag and message
    const isErrorMessage = children[1]?.value === "true";
    const message = children[2]?.value || "No message available";

    if (isErrorMessage) {
      console.error(`Error: ${message}`);
      setLoading(false);
      toast.error(`Error: ${message}`, {
        position: "top-right",
      });
    } else {
      console.log(`Success: ${message}`);
      setLoading(false);
      toast.success(`Success: ${message}`, {
        position: "top-right",
      });

      // Clear all fields and selected document
      clearFormFields();
    }
  };

  // Function to clear all fields and reset the form
  const clearFormFields = () => {
    setDocumentNo(""); // Clear Document Number field
    setIssueDate(""); // Clear Issue Date field
    setExpiryDate(""); // Clear Expiry Date field
    setDocumentDetails(""); // Clear Document Details field
    setRemarks(""); // Clear Remarks field
    setSelectedFile(null); // Clear selected file
    setBase64String(""); // Clear Base64 string for file
    // Reset the file input element itself
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // Clear the file input
    }
  };

  const handleRadioChange = (key, value) => {
    setRadioValue((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleNotesClick = (questionGID) => {
    setCurrentQuestionGID(questionGID);
    setCurrentNote(questionNotes[questionGID] || "");
    setNotesModalOpen(true);
  };

  // Function to save the note for the current question
  const handleSaveNote = () => {
    if (!currentQuestionGID) {
      console.error("No question selected for saving notes.");
      return;
    }

    setQuestionNotes((prevNotes) => ({
      ...prevNotes,
      [currentQuestionGID]: currentNote, // Save the note for the specific question
    }));

    setCurrentNote(""); // Clear the current note
    setNotesModalOpen(false); // Close the modal after saving
  };

  // Save handler
  const handleSaveQuest = () => {
    console.log("All Notes:", questionNotes);
    console.log("Saved Question Data:", questionState);
    setLoading(true);
    // Save the KYC data by calling saveQuestionskyc
    saveQuestionskyc(questionNotes);

    // Clear all notes and radio selections
    setQuestionNotes({});
    setRadioValue({});
    setCurrentNote("");
    setCurrentQuestionGID("");
    setNotesModalOpen(false);
    // setDueDiligenceType("");
    // Optionally, reset other states if necessary, e.g., questionState, etc.
    setQuestionState([]);
    // setKYCQuestions([]);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result.split(",")[1]; // Extract only the Base64 string
        setBase64String(base64);
        console.log("Base64 String:", base64);
      };
      reader.onerror = (error) => {
        console.error("Error converting file to Base64:", error);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleModalClose = () => {
    setNotesModalOpen(false);
    setSelectedQuestion(null);
  };

  const handleNewDocument = () => {
    setDocumentNo("");
    setExpiryDate("");
    setExpiryDateChecked(true);
    setDocumentDetails("");
    setRemarks("");
    setSelectedFile(null);
    setBase64String("");

    // Reset the file input element itself
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };
  const getDropdownLabel = () => {
    switch (customerDetails?.rbaScoreParameter) {
      case "HIGH RISK":
        return "Enhanced Due Diligence";
        setDueDiligenceType(3);
      case "MEDIUM HIGH RISK":
        return "Standard Due Diligence";
        setDueDiligenceType(1);
      default:
        return "Simplified Due Diligence";

        setDueDiligenceType(2);
    }
  };

  const getDropdownValue = () => {
    switch (customerDetails?.rbaScoreParameter) {
      case "HIGH RISK":
        return "enhanced_due_diligence";
        setDueDiligenceType(3);
      case "MEDIUM HIGH RISK":
        return "standard_due_diligence";
        setDueDiligenceType(1);
      default:
        return "simplified_due_diligence";
        setDueDiligenceType(2);
    }
  };

  const handleSaveReview = (selectedId, value) => {
    console.log(`Review saved for Due Diligence Type: ${selectedId}`);
    console.log(`Review saved for Due Diligence Type value: ${value}`);
    setDueDiligenceType(3);
    customerKycQuest(selectedId);

    // Additional logic for saving review can go here
  };

  const renderSectionToggle = (isOpen, toggleFunc) =>
    isOpen ? (
      <FaChevronUp onClick={toggleFunc} />
    ) : (
      <FaChevronDown onClick={toggleFunc} />
    );

  const handleSelectRelation = (relationsData) => {
    console.log("Selected Relation:", relationsData);
    console.log("Selected Relation GID:", relationsData.referenceGid);
    setSelectedRefTypeID(relationsData.refTypId);
    // Update the state with the selected referenceGid
    setSelectedReferenceGid(relationsData.referenceGid);
    // customerKycQuest();
  };
  if (showSuccess) {
    return (
      <div
        style={{
          backgroundColor: "#fff",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h1 style={{ color: "#4caf50", fontSize: "24px" }}>
          Customer's answers have been submitted successfully!
        </h1>
      </div>
    );
  }
  return (
    <div className="background-container">
      <div className="kyc-form">
        <h2 className="kyc-title">KYC Process</h2>
        {loading && <LoadingSpinner />}

        {/* Personal Information Section */}
        <section className="section">
          <h3 className="section-title clickable">
            Personal Information{" "}
            {/* {renderSectionToggle(isPersonalInfoOpen, () =>
              setPersonalInfoOpen(!isPersonalInfoOpen)
            )} */}
          </h3>

          <div className="details-container">
            <div className="row">
              <div className="column">
                <label className="field-label">Given Name</label>
                <label className="textLab">{customerDetails.legalName}</label>
              </div>
              <div className="column">
                <label className="field-label">Surname</label>
                <label className="textLab">{customerDetails.lastName}</label>
              </div>
            </div>
            <div className="row">
              <div className="column">
                <label className="field-label">Other</label>
                <label className="textLab">N/A</label>
              </div>
              <div className="column">
                <label className="field-label">Date of Birth</label>
                <label className="textLab">
                  {customerDetails.dateOfIncorporation}
                </label>
              </div>
            </div>
            <div className="row">
              <div className="column">
                <label className="field-label">ID Type</label>
                <label className="textLab">{customerDetails.licenseType}</label>
              </div>
              <div className="column">
                <label className="field-label">ID Number</label>
                <label className="textLab">
                  {customerDetails.licenseNumber}
                </label>
              </div>
            </div>
            {/* <div className="row">
              <div className="column">
                <label className="field-label">Expiry Date</label>
                <label className="textLab">
                  {customerDetails.licenseNumber}
                </label>
              </div>
              <div className="column">
                <label className="field-label">Street Address</label>
                <label className="textLab">
                  {customerDetails.licenseNumber}
                </label>
              </div>
            </div> */}
          </div>
        </section>

        {/* Relations Section */}
        <section className="section">
          <h3 className="section-title clickable">
            Relations{" "}
            {renderSectionToggle(isRelationsOpen, () =>
              setRelationsOpen(!isRelationsOpen)
            )}
          </h3>
          {isRelationsOpen && (
            <div className="relations-content">
              {/* Table Header */}
              <div className="row heading-row">
                <div className="column heading-column">
                  <strong></strong>
                </div>
                <div className="column heading-column">
                  <strong>Entry Date</strong>
                </div>
                <div className="column heading-column">
                  <strong>Name</strong>
                </div>
                <div className="column heading-column">
                  <strong>Type</strong>
                </div>
                <div className="column heading-column">
                  <strong>Status</strong>
                </div>
                <div className="column heading-column">
                  <strong>Relation Type</strong>
                </div>
              </div>

              {/* Relations Data */}
              <div className="data-container">
                {typeof relationsData === "string" ? (
                  // Display message if no data is available
                  <div className="no-data">
                    <p>{relationsData}</p> {/* "No Data Available" */}
                  </div>
                ) : (
                  // Render data rows for each relation
                  relationsData.map(
                    (relation, index) => (
                      console.log("relation", relation),
                      (
                        <div className="row data-row" key={index}>
                          <div className="column">
                            <button
                              className="select-button"
                              onClick={() => handleSelectRelation(relation)}
                            >
                              Select
                            </button>
                          </div>
                          <div className="column">
                            <p>{relation.dateOfIncorporation || "N/A"}</p>
                          </div>
                          <div className="column">
                            <p>{relation.fullName || "N/A"}</p>
                          </div>
                          <div className="column">
                            <p>{relation.entityType || "N/A"}</p>
                          </div>
                          <div
                            className={`column ${
                              relation.kycStatus === "COMPLETE"
                                ? "green-bg"
                                : "red-bg"
                            }`}
                          >
                            <p>{relation.kycStatus || "N/A"}</p>
                          </div>
                          <div className="column">
                            <p>{relation.refName || "N/A"}</p>
                          </div>
                        </div>
                      )
                    )
                  )
                )}
              </div>
            </div>
          )}

          {/* {isRelationsOpen && (
            <div className="relations-content">
              <div className="row heading-row">
                <div className="column heading-column">
                  <strong></strong>
                </div>
                <div className="column heading-column">
                  <strong>Entry Date</strong>
                </div>
                <div className="column heading-column">
                  <strong>Name</strong>
                </div>
                <div className="column heading-column">
                  <strong>Type</strong>
                </div>
                <div className="column heading-column">
                  <strong>Status</strong>
                </div>
                <div className="column heading-column">
                  <strong>Relation Type</strong>
                </div>
              </div>

              <div className="data-container">
                {typeof relationsData === "string" ? (
                  // Display message if no data is available
                  <div className="no-data">
                    <p>{relationsData}</p> 
                  </div>
                ) : (
                  <div className="row data-row">
                    <div className="column">
                      <button
                        className="select-button"
                        onClick={() => handleSelectRelation(relationsData)}
                      >
                        Select
                      </button>
                    </div>
                    <div className="column">
                      <p>{relationsData.dateOfIncorporation || "N/A"}</p>
                    </div>
                    <div className="column">
                      <p>{relationsData.fullName || "N/A"}</p>
                    </div>
                    <div className="column">
                      <p>{relationsData.entityType || "N/A"}</p>
                    </div>
                    <div
                      className={`column ${
                        relationsData.kycStatus === "COMPLETE"
                          ? "green-bg"
                          : "red-bg"
                      }`}
                    >
                      <p>{relationsData.kycStatus || "N/A"}</p>
                    </div>
                    <div className="column">
                      <p>{relationsData.refName || "N/A"}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )} */}
        </section>

        {/* KYC Section */}
        <section className="section">
          <h3 className="section-title clickable">
            KYC {renderSectionToggle(isKYCOpen, () => setKYCOpen(!isKYCOpen))}
          </h3>
          {isKYCOpen && (
            <div>
              <div className="row">
                <div className="column">
                  <label>Due Diligence Type:</label>
                  <select value={getDropdownValue(customerDetails)} disabled>
                    <option value="">
                      {getDropdownLabel(customerDetails)}
                    </option>
                  </select>
                </div>
              </div>

              <div className="button-row">
                <button className="btn-save" onClick={handleSaveQuest}>
                  Save Review
                </button>
              </div>
              {kycQuestions.map((category, categoryIndex) => (
                <div key={categoryIndex}>
                  <h3>{category.categoryName}</h3>
                  <div className="row heading-row">
                    <div className="column heading-column">
                      <strong>Questions</strong>
                    </div>
                    <div className="column heading-column">
                      <strong>Purpose</strong>
                    </div>
                    <div className="column heading-column">
                      <strong>Notes</strong>
                    </div>
                    <div className="column heading-column">
                      <strong>Applied</strong>
                    </div>
                  </div>

                  {category.questionDetails.map((question, questionIndex) => {
                    const key = `${categoryIndex}-${questionIndex}`;
                    const currentState = radioValue[key] || null;

                    return (
                      <div className="row data-row" key={questionIndex}>
                        <div className="column">
                          <p>{question.questionText}</p>
                        </div>

                        <div className="column">
                          <p>Purpose details here</p>
                        </div>

                        <div className="column">
                          <p
                            onClick={() =>
                              handleNotesClick(question.questionGID)
                            }
                            className="notes-link"
                          >
                            Notes
                          </p>
                        </div>

                        <div className="column radio-group">
                          <label className="radio-yes">
                            <input
                              type="radio"
                              name={`${category.categoryGID}-${question.questionGID}`}
                              value="Yes"
                              checked={
                                radioValue[
                                  `${category.categoryGID}-${question.questionGID}`
                                ] === "Yes"
                              }
                              onChange={() =>
                                handleRadioChange(
                                  `${category.categoryGID}-${question.questionGID}`,
                                  "Yes"
                                )
                              }
                            />
                            Yes
                          </label>
                          <label className="radio-no">
                            <input
                              type="radio"
                              name={`${category.categoryGID}-${question.questionGID}`}
                              value="No"
                              checked={
                                radioValue[
                                  `${category.categoryGID}-${question.questionGID}`
                                ] === "No"
                              }
                              onChange={() =>
                                handleRadioChange(
                                  `${category.categoryGID}-${question.questionGID}`,
                                  "No"
                                )
                              }
                            />
                            No
                          </label>
                          <label className="radio-na">
                            <input
                              type="radio"
                              name={`${category.categoryGID}-${question.questionGID}`}
                              value="NA"
                              checked={
                                radioValue[
                                  `${category.categoryGID}-${question.questionGID}`
                                ] === "NA"
                              }
                              onChange={() =>
                                handleRadioChange(
                                  `${category.categoryGID}-${question.questionGID}`,
                                  "NA"
                                )
                              }
                            />
                            N/A
                          </label>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Document Uploading Section */}
        <section className="section">
          <h3 className="section-title">Document Uploading</h3>
          <div className="form-row">
            <div className="form-column">
              <label>Document No:</label>
              <input
                type="text"
                value={documentNo}
                onChange={(e) => setDocumentNo(e.target.value)}
              />
            </div>
            <div className="form-column checkbox-column">
              <label>
                <input
                  type="checkbox"
                  checked={expiryDateChecked}
                  onChange={() => setExpiryDateChecked(!expiryDateChecked)}
                />
                Is Expiry Date
              </label>
            </div>
          </div>

          {expiryDateChecked && (
            <div className="form-row">
              <div className="form-column">
                <label>Issue Date:</label>
                <input
                  type="date"
                  value={issueDate}
                  min="1900-01-01"
                  max="2100-12-31"
                  onChange={(e) => setIssueDate(e.target.value)}
                />
              </div>
              <div className="form-column">
                <label>Expiry Date:</label>
                <input
                  type="date"
                  value={expiryDate}
                  min="1900-01-01"
                  max="2100-12-31"
                  onChange={(e) => setExpiryDate(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="form-row">
            <div className="form-column">
              <label>Document Details:</label>
              <textarea
                value={documentDetails}
                onChange={(e) => setDocumentDetails(e.target.value)}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-column">
              <label>Remarks:</label>
              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-column">
              <label>Upload File:</label>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
              />
            </div>
          </div>
          <div className="button-row">
            <button className="btn-primary" onClick={() => saveDocumentkyc()}>
              Save Document
            </button>
            <button className="btn-secondary" onClick={handleNewDocument}>
              New Document
            </button>
          </div>
        </section>
      </div>
      {isNotesModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Add/Edit Note</h3>
            <textarea
              value={currentNote}
              onChange={(e) => setCurrentNote(e.target.value)}
              placeholder="Enter your note here"
              className="modal-textarea"
            />
            <div className="modal-buttons">
              <button onClick={handleSaveNote} className="modal-save-button">
                Save Note
              </button>
              <button onClick={handleModalClose} className="modal-close-button">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Toaster />
    </div>
  );
};

export default KycProcess;
