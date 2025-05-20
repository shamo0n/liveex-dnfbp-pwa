import axios from "axios";
import XMLParser from "react-xml-parser";
import { dateformatted } from "../utils/util";

export const Constants = {
  ////////////////////////LiveEx_DNFBPS_Digital_API//////////////////////
  // API: "https://liveexshield.com/LiveEx_DNFBPS_Digital_API/DNFBPS_API.asmx",

  /////////// LiveEx_DNFBPS_Digital_API 2025///////
  // API: "https://liveexshield.com/LiveEx_DNFBPS_Digital_API_2025/DNFBPS_API.asmx",

  /////////// DNFBPS_AGENTS_Digital_API///////
  API: "https://liveexshield.com/DNFBPS_AGENTS_Digital_API/DNFBPS_API.asmx",
};

const soapXMLMain = (body) => {
  return `<?xml version="1.0" encoding="utf-8"?>
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
      <soap:Body>
      ${body}
      </soap:Body>
    </soap:Envelope>`;
};

const axiosCall = (xmlFunction, myCallback) => {
  const xmls = soapXMLMain(xmlFunction);
  const returnData = {
    success: false,
    responseBody: null,
  };
  axios
    .post(Constants.API, xmls, {
      headers: { "Content-Type": "text/xml; charset=utf-8" },
    })
    .then((res) => {
      const json = new XMLParser().parseFromString(res.data);
      returnData.success = true;
      returnData.responseBody = json.children[0].children[0].children[0];
      myCallback(returnData);
    })
    .catch((err) => {
      returnData.success = false;
      returnData.responseBody = err;
      myCallback(returnData);
    });
};
///////////////////////DNFBPS API'S STARTED//////////////////////

export const GET_COMPANY_DETAILSAPI = (body, myCallback) => {
  const xmlFunction = `
    <GET_COMPANY_DETAILS xmlns="http://tmsapi.org/">
      <COMPANY_GID>${body.COMPANY_GID}</COMPANY_GID>
      <AGENT_GID>${body.AGENT_GID}</AGENT_GID>
    </GET_COMPANY_DETAILS>`;
  console.log(xmlFunction);
  axiosCall(xmlFunction, myCallback);
};
export const SENT_MAILAPI = (body, myCallback) => {
  const xmlFunction = `
    <SENT_MAIL xmlns="http://tmsapi.org/">
      <Obj_Login>
        <CompanyCode>${body.CompanyCode}</CompanyCode>
        <UserName>${body.UserName}</UserName>
        <Password>${body.Password}</Password>
      </Obj_Login>
      <Obj_OTP>
        <Email>${body.Email}</Email>
        <OTP>${body.OTP}</OTP>
        <ClientName>${body.ClientName}</ClientName>
        <Title>${body.Title}</Title>
        <Subject>${body.Subject}</Subject>
        <Body>${body.Body}</Body>
      </Obj_OTP>
    </SENT_MAIL>`;
  console.log(xmlFunction);
  axiosCall(xmlFunction, myCallback);
};
export const CHECK_CUSTOMER_BY_EMAILAPI = (body, myCallback) => {
  const xmlFunction = `
    <CHECK_CUSTOMER_BY_EMAIL xmlns="http://tmsapi.org/">
      <Obj_Login>
        <CompanyCode>${body.CompanyCode}</CompanyCode>
        <UserName>${body.UserName}</UserName>
        <Password>${body.Password}</Password>
      </Obj_Login>
      <strEmail>${body.strEmail}</strEmail>
    </CHECK_CUSTOMER_BY_EMAIL>`;
  console.log(xmlFunction);
  axiosCall(xmlFunction, myCallback);
};
export const CHECK_CUSTOMER_BY_EMAIL_IIAPI = (body, myCallback) => {
  const xmlFunction = `
    <CHECK_CUSTOMER_BY_EMAIL_II xmlns="http://tmsapi.org/">
      <Obj_Login>
        <CompanyCode>${body.CompanyCode}</CompanyCode>
        <UserName>${body.UserName}</UserName>
        <Password>${body.Password}</Password>
      </Obj_Login>
      <strEmail>${body.strEmail}</strEmail>
    </CHECK_CUSTOMER_BY_EMAIL_II>`;
  console.log(xmlFunction);
  axiosCall(xmlFunction, myCallback);
};
export const SAVE_CUSTOMER_INDIVIDUALAPI = (body, myCallback) => {
  console.log("body.CS_DATE_OF_BIRTH", body.CS_DATE_OF_BIRTH);
  console.log("body.CS_ISSUE_DATE", body.CS_ISSUE_DATE);
  console.log("body.CS_PROFESSION", body.CS_PROFESSION);
  console.log("typeof.CS_PROFESSION", typeof body.CS_PROFESSION);

  const xmlFunction = `<SAVE_CUSTOMER_INDIVIDUAL xmlns="http://tmsapi.org/">
      <Obj_Login>
        <CompanyCode>${body.CompanyCode}</CompanyCode>
        <UserName>${body.UserName}</UserName>
        <Password>${body.Password}</Password>
      </Obj_Login>
      <Obj_CS>
        <CS_CORE_SYS_ID>${body.CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <CS_FIRST_NAME>${body.CS_FIRST_NAME}</CS_FIRST_NAME>
        <CS_LAST_NAME>${body.CS_LAST_NAME}</CS_LAST_NAME>
        <CS_DATE_OF_BIRTH>${body.CS_DATE_OF_BIRTH}</CS_DATE_OF_BIRTH>
        <CS_CNTRY_OF_NAT>${body.CS_CNTRY_OF_NAT}</CS_CNTRY_OF_NAT>
        <CS_ID_TYPE>${body.CS_ID_TYPE}</CS_ID_TYPE>
        <CS_ID_NUMBER>${body.CS_ID_NUMBER}</CS_ID_NUMBER>
        <CS_ISSUE_DATE>${body.CS_ISSUE_DATE}</CS_ISSUE_DATE>
        <CS_EXPIRY_DATE>${body.CS_EXPIRY_DATE}</CS_EXPIRY_DATE>
        <CS_SOF>${body.CS_SOF}</CS_SOF>
        <CS_EMAIL>${body.CS_EMAIL}</CS_EMAIL>
        <CS_PHONE>${body.CS_PHONE}</CS_PHONE>
        <CS_ADDRESS>${body.CS_ADDRESS}</CS_ADDRESS>
        <CS_OCCUPATION>${body.CS_OCCUPATION}</CS_OCCUPATION>
        <CS_SOW>${body.CS_SOW}</CS_SOW>
        <CS_PEP>${body.CS_PEP}</CS_PEP>
        <CS_CITY>${body.CS_CITY}</CS_CITY>
        <CS_RESIDENCY_STATUS>${body.CS_RESIDENCY_STATUS}</CS_RESIDENCY_STATUS>
        <CS_COUNTRY_OF_BIRTH>${body.CS_COUNTRY_OF_BIRTH}</CS_COUNTRY_OF_BIRTH>
        <CS_CNTRY_OF_DUAL_NATIONALITY>${body.CS_CNTRY_OF_DUAL_NATIONALITY}</CS_CNTRY_OF_DUAL_NATIONALITY>
        <CS_PROFESSION>${body.CS_PROFESSION}</CS_PROFESSION>
      </Obj_CS>
    </SAVE_CUSTOMER_INDIVIDUAL>`;
  console.log(xmlFunction);
  axiosCall(xmlFunction, myCallback);
};
export const SAVE_CUSTOMER_LEGALAPI = (body, myCallback) => {
  const xmlFunction = `<SAVE_CUSTOMER_LEGAL xmlns="http://tmsapi.org/">
      <Obj_Login>
        <CompanyCode>${body.CompanyCode}</CompanyCode>
        <UserName>${body.UserName}</UserName>
        <Password>${body.Password}</Password>
      </Obj_Login>
      <Obj_CS>
        <CS_CORE_SYS_ID>${body.CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <CS_LEGAL_NAME>${body.CS_LEGAL_NAME}</CS_LEGAL_NAME>
        <CS_DATE_OF_INC>${body.CS_DATE_OF_INC}</CS_DATE_OF_INC>
        <CS_CNTRY_OF_INC>${body.CS_CNTRY_OF_INC}</CS_CNTRY_OF_INC>
        <CS_LICENSE_TYPE>${body.CS_LICENSE_TYPE}</CS_LICENSE_TYPE>
        <CS_ID_NUMBER>${body.CS_ID_NUMBER}</CS_ID_NUMBER>
        <CS_ISSUE_DATE>${body.CS_ISSUE_DATE}</CS_ISSUE_DATE>
        <CS_EXPIRY_DATE>${body.CS_EXPIRY_DATE}</CS_EXPIRY_DATE>
        <CS_SOF>${body.CS_SOF}</CS_SOF>
        <CS_EMAIL>${body.CS_EMAIL}</CS_EMAIL>
        <CS_PHONE>${body.CS_PHONE}</CS_PHONE>
        <CS_ADDRESS>${body.CS_ADDRESS}</CS_ADDRESS>
        <CS_CITY>${body.CS_CITY}</CS_CITY>
        <CS_TRN_NUMBER>${body.CS_TRN_NUMBER}</CS_TRN_NUMBER>
        <CS_ADDRESS_EXPIRY_DATE>${body.CS_ADDRESS_EXPIRY_DATE}</CS_ADDRESS_EXPIRY_DATE>
        <CS_MANAGEMENT_COMPANY>${body.CS_MANAGEMENT_COMPANY}</CS_MANAGEMENT_COMPANY>
        <CS_BS_ACTICITY>${body.CS_BS_ACTICITY}</CS_BS_ACTICITY>
        <CS_OP_CNTRY>${body.CS_OP_CNTRY}</CS_OP_CNTRY>
        <CS_OTHER_DETAILS>${body.CS_OTHER_DETAILS}</CS_OTHER_DETAILS>
        <CS_CNTRY_OF_SOF>${body.CS_CNTRY_OF_SOF}</CS_CNTRY_OF_SOF>
        <CS_RESIDENCY_STATUS>${body.CS_RESIDENCY_STATUS}</CS_RESIDENCY_STATUS>
        <CS_LICENSE_CATEGORY>${body.CS_LICENSE_CATEGORY}</CS_LICENSE_CATEGORY>
        <CS_JURISDICTION>${body.CS_JURISDICTION}</CS_JURISDICTION>
      </Obj_CS>
    </SAVE_CUSTOMER_LEGAL>`;
  console.log(xmlFunction);
  axiosCall(xmlFunction, myCallback);
};
export const SAVE_CUSTOMER_INDIVIDUAL_IIAPI = (body, myCallback) => {
  const xmlFunction = `<SAVE_CUSTOMER_INDIVIDUAL_II xmlns="http://tmsapi.org/">
      <CUSTOMER_GID_L>${body.CUSTOMER_GID_L}</CUSTOMER_GID_L>
      <COMPANY_GID_L>${body.COMPANY_GID_L}</COMPANY_GID_L>
      <AGENT_GID_L>${body.AGENT_GID_L}</AGENT_GID_L>
      <Obj_CS>
        <CS_CORE_SYS_ID>${body.CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <CS_FIRST_NAME>${body.CS_FIRST_NAME}</CS_FIRST_NAME>
        <CS_LAST_NAME>${body.CS_LAST_NAME}</CS_LAST_NAME>
        <CS_DATE_OF_BIRTH>${body.CS_DATE_OF_BIRTH}</CS_DATE_OF_BIRTH>
        <CS_CNTRY_OF_NAT>${body.CS_CNTRY_OF_NAT}</CS_CNTRY_OF_NAT>
        <CS_ID_TYPE>${body.CS_ID_TYPE}</CS_ID_TYPE>
        <CS_ID_NUMBER>${body.CS_ID_NUMBER}</CS_ID_NUMBER>
        <CS_ISSUE_DATE>${body.CS_ISSUE_DATE}</CS_ISSUE_DATE>
        <CS_EXPIRY_DATE>${body.CS_EXPIRY_DATE}</CS_EXPIRY_DATE>
        <CS_SOF>${body.CS_SOF}</CS_SOF>
        <CS_EMAIL>${body.CS_EMAIL}</CS_EMAIL>
        <CS_PHONE>${body.CS_PHONE}</CS_PHONE>
        <CS_ADDRESS>${body.CS_ADDRESS}</CS_ADDRESS>
        <CS_OCCUPATION>${body.CS_OCCUPATION}</CS_OCCUPATION>
        <CS_SOW>${body.CS_SOW}</CS_SOW>
        <CS_PEP>${body.CS_PEP}</CS_PEP>
        <CS_CITY>${body.CS_CITY}</CS_CITY>
        <CS_RESIDENCY_STATUS>${body.CS_RESIDENCY_STATUS}</CS_RESIDENCY_STATUS>
        <CS_COUNTRY_OF_BIRTH>${body.CS_COUNTRY_OF_BIRTH}</CS_COUNTRY_OF_BIRTH>
        <CS_CNTRY_OF_DUAL_NATIONALITY>${body.CS_CNTRY_OF_DUAL_NATIONALITY}</CS_CNTRY_OF_DUAL_NATIONALITY>
        <CS_PROFESSION>${body.CS_PROFESSION}</CS_PROFESSION>
        <CS_CHANNEL>2</CS_CHANNEL>
      </Obj_CS>
    </SAVE_CUSTOMER_INDIVIDUAL_II>`;
  console.log(xmlFunction);
  axiosCall(xmlFunction, myCallback);
};
export const SAVE_CUSTOMER_LEGAL_IIAPI = (body, myCallback) => {
  const xmlFunction = `<SAVE_CUSTOMER_LEGAL_II xmlns="http://tmsapi.org/">
      <CUSTOMER_GID_L>${body.CUSTOMER_GID_L}</CUSTOMER_GID_L>
      <COMPANY_GID_L>${body.COMPANY_GID_L}</COMPANY_GID_L>
      <AGENT_GID_L>${body.AGENT_GID_L}</AGENT_GID_L>
      <Obj_CS>
        <CS_CORE_SYS_ID>${body.CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <CS_LEGAL_NAME>${body.CS_LEGAL_NAME}</CS_LEGAL_NAME>
        <CS_DATE_OF_INC>${body.CS_DATE_OF_INC}</CS_DATE_OF_INC>
        <CS_CNTRY_OF_INC>${body.CS_CNTRY_OF_INC}</CS_CNTRY_OF_INC>
        <CS_LICENSE_TYPE>${body.CS_LICENSE_TYPE}</CS_LICENSE_TYPE>
        <CS_ID_NUMBER>${body.CS_ID_NUMBER}</CS_ID_NUMBER>
        <CS_ISSUE_DATE>${body.CS_ISSUE_DATE}</CS_ISSUE_DATE>
        <CS_EXPIRY_DATE>${body.CS_EXPIRY_DATE}</CS_EXPIRY_DATE>
        <CS_SOF>${body.CS_SOF}</CS_SOF>
        <CS_EMAIL>${body.CS_EMAIL}</CS_EMAIL>
        <CS_PHONE>${body.CS_PHONE}</CS_PHONE>
        <CS_ADDRESS>${body.CS_ADDRESS}</CS_ADDRESS>
        <CS_CITY>${body.CS_CITY}</CS_CITY>
        <CS_TRN_NUMBER>${body.CS_TRN_NUMBER}</CS_TRN_NUMBER>
        <CS_ADDRESS_EXPIRY_DATE>${body.CS_ADDRESS_EXPIRY_DATE}</CS_ADDRESS_EXPIRY_DATE>
        <CS_MANAGEMENT_COMPANY>${body.CS_MANAGEMENT_COMPANY}</CS_MANAGEMENT_COMPANY>
        <CS_BS_ACTICITY>${body.CS_BS_ACTICITY}</CS_BS_ACTICITY>
        <CS_OP_CNTRY>${body.CS_OP_CNTRY}</CS_OP_CNTRY>
        <CS_OTHER_DETAILS>${body.CS_OTHER_DETAILS}</CS_OTHER_DETAILS>
        <CS_CNTRY_OF_SOF>${body.CS_CNTRY_OF_SOF}</CS_CNTRY_OF_SOF>
        <CS_RESIDENCY_STATUS>${body.CS_RESIDENCY_STATUS}</CS_RESIDENCY_STATUS>
        <CS_LICENSE_CATEGORY>${body.CS_LICENSE_CATEGORY}</CS_LICENSE_CATEGORY>
        <CS_JURISDICTION>${body.CS_JURISDICTION}</CS_JURISDICTION>
      </Obj_CS>
    </SAVE_CUSTOMER_LEGAL_II>`;
  console.log(xmlFunction);
  axiosCall(xmlFunction, myCallback);
};
export const SAVE_DOCUMENTAPI = (body, myCallback) => {
  const xmlFunction = `<SAVE_DOCUMENT xmlns="http://tmsapi.org/">
      <Obj_Login>
        <CompanyCode>${body.CompanyCode}</CompanyCode>
        <UserName>${body.UserName}</UserName>
        <Password>${body.Password}</Password>
      </Obj_Login>
      <Obj_Docs>
        <DocumentSave>
          <Doccument_Master_type>${body.Doccument_Master_type}</Doccument_Master_type>
          <CORE_SYSTEM_ID>${body.CORE_SYSTEM_ID}</CORE_SYSTEM_ID>
          <Document_NO>${body.Document_NO}</Document_NO>
          <Document_issue_Date>${body.Document_issue_Date}</Document_issue_Date>
          <Document_expiry_Date>${body.Document_expiry_Date}</Document_expiry_Date>
          <doc_MASTER_DETAILS>${body.doc_MASTER_DETAILS}</doc_MASTER_DETAILS>
          <remarks>${body.remarks}</remarks>
          <doc_name>${body.doc_name}</doc_name>
          <doc_Byte>${body.doc_Byte}</doc_Byte>
          <doc_Base64>${body.doc_Base64}</doc_Base64>
        </DocumentSave>
      </Obj_Docs>
    </SAVE_DOCUMENT>`;
  console.log(xmlFunction);
  axiosCall(xmlFunction, myCallback);
};

export const SAVE_SHAREHOLDERAPI = (body, myCallback) => {
  const xmlFunction = `<SAVE_SHAREHOLDER xmlns="http://tmsapi.org/">
      <Obj_Login>
        <CompanyCode>${body.CompanyCode}</CompanyCode>
        <UserName>${body.UserName}</UserName>
        <Password>${body.Password}</Password>
      </Obj_Login>
      <Obj_SH>
        <CS_CORE_SYS_ID>${body.CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <SH_Date_of_INC>${body.SH_Date_of_INC}</SH_Date_of_INC>
        <SH_Name>${body.SH_Name}</SH_Name>
        <SH_INC_Country>${body.SH_INC_Country}</SH_INC_Country>
        <SH_TYPE>${body.SH_TYPE}</SH_TYPE>
        <SH_LICENSE_TYPE>${body.SH_LICENSE_TYPE}</SH_LICENSE_TYPE>
        <SH_LICENSE_NUMBER>${body.SH_LICENSE_NUMBER}</SH_LICENSE_NUMBER>
        <SH_ISSUE_DATE>${body.SH_ISSUE_DATE}</SH_ISSUE_DATE>
        <SH_EXPIRY_DATE>${body.SH_EXPIRY_DATE}</SH_EXPIRY_DATE>
        <SH_SOF>${body.SH_SOF}</SH_SOF>
        <SH_EMAIL>${body.SH_EMAIL}</SH_EMAIL>
        <SH_PHONE>${body.SH_PHONE}</SH_PHONE>
        <SH_OFFICE_ADDRESS>${body.SH_OFFICE_ADDRESS}</SH_OFFICE_ADDRESS>
        <SH_PERCENTAGE>${body.SH_PERCENTAGE}</SH_PERCENTAGE>
        <SH_BS_ACTICITY>${body.SH_BS_ACTICITY}</SH_BS_ACTICITY>
        <SH_OP_CNTRY>${body.SH_OP_CNTRY}</SH_OP_CNTRY>
        <SH_OTHER_DETAILS>${body.SH_OTHER_DETAILS}</SH_OTHER_DETAILS>
        <SH_CNTRY_OF_SOF>${body.SH_CNTRY_OF_SOF}</SH_CNTRY_OF_SOF>
      </Obj_SH>
      <Obj_UBO>
        <UBO_Name>${body.UBO_Name}</UBO_Name>
        <UBO_Nat_Country>${body.UBO_Nat_Country}</UBO_Nat_Country>
        <UBO_RES_Country>${body.UBO_RES_Country}</UBO_RES_Country>
        <UBO_Occupation>${body.UBO_Occupation}</UBO_Occupation>
        <UBO_SOF>${body.UBO_SOF}</UBO_SOF>
        <UBO_SOW>${body.UBO_SOW}</UBO_SOW>
        <UBO_ID_TypeID>${body.UBO_ID_TypeID}</UBO_ID_TypeID>
        <UBO_ID_Number>${body.UBO_ID_Number}</UBO_ID_Number>
        <UBO_ID_PlaceOfIssue>${body.UBO_ID_PlaceOfIssue}</UBO_ID_PlaceOfIssue>
        <UBO_ID_ExpiryDate>${body.UBO_ID_ExpiryDate}</UBO_ID_ExpiryDate>
        <UBO_DateofBirth>${body.UBO_DateofBirth}</UBO_DateofBirth>
        <UBO_Address>${body.UBO_Address}</UBO_Address>
        <UBO_Email>${body.UBO_Email}</UBO_Email>
        <UBO_Phone>${body.UBO_Phone}</UBO_Phone>
        <UBO_Place_Birth>${body.UBO_Place_Birth}</UBO_Place_Birth>
        <UBO_Pep>${body.UBO_Pep}</UBO_Pep>
        <UBO_Expected_Income_Annual>${body.UBO_Expected_Income_Annual}</UBO_Expected_Income_Annual>
        <UBO_Share_Percentage>${body.UBO_Share_Percentage}</UBO_Share_Percentage>
      </Obj_UBO>
    </SAVE_SHAREHOLDER>`;
  console.log(xmlFunction);
  axiosCall(xmlFunction, myCallback);
};

export const SAVE_SHAREHOLDER_INDAPI = (body, myCallback) => {
  const xmlFunction = `<SAVE_SHAREHOLDER_IND xmlns="http://tmsapi.org/">
      <Obj_Login>
        <CompanyCode>${body.CompanyCode}</CompanyCode>
        <UserName>${body.UserName}</UserName>
        <Password>${body.Password}</Password>
      </Obj_Login>
      <Obj_SH>
        <CS_CORE_SYS_ID>${body.CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <SH_Name>${body.SH_Name}</SH_Name>
        <SH_Nat_Country>${body.SH_Nat_Country}</SH_Nat_Country>
        <SH_RES_Country>${body.SH_RES_Country}</SH_RES_Country>
        <SH_SOF>${body.SH_SOF}</SH_SOF>
        <SH_SOW>${body.SH_SOW}</SH_SOW>
        <SH_Occupation>${body.SH_Occupation}</SH_Occupation>
        <SH_ID_TypeID>${body.SH_ID_TypeID}</SH_ID_TypeID>
        <SH_ID_Number>${body.SH_ID_Number}</SH_ID_Number>
        <SH_ID_PlaceOfIssue>${body.SH_ID_PlaceOfIssue}</SH_ID_PlaceOfIssue>
        <SH_ID_ExpiryDate>${body.SH_ID_ExpiryDate}</SH_ID_ExpiryDate>
        <SH_DateofBirth>${body.SH_DateofBirth}</SH_DateofBirth>
        <SH_Address>${body.SH_Address}</SH_Address>
        <SH_Email>${body.SH_Email}</SH_Email>
        <SH_Phone>${body.SH_Phone}</SH_Phone>
        <SH_Place_Birth>${body.SH_Place_Birth}</SH_Place_Birth>
        <SH_Expected_Annual_Income>${body.SH_Expected_Annual_Income}</SH_Expected_Annual_Income>
        <SH_Pep>${body.SH_Pep}</SH_Pep>
        <SH_Percentage>${body.SH_Percentage}</SH_Percentage>
        <SH_DUAL_NATIONALITY>${body.SH_DUAL_NATIONALITY}</SH_DUAL_NATIONALITY>
      </Obj_SH>
    </SAVE_SHAREHOLDER_IND>`;
  console.log(xmlFunction);
  axiosCall(xmlFunction, myCallback);
};
export const SAVE_SHAREHOLDER_TRUSTAPI = (body, myCallback) => {
  const xmlFunction = `<SAVE_SHAREHOLDER_TRUST xmlns="http://tmsapi.org/">
      <Obj_Login>
        <CompanyCode>${body.CompanyCode}</CompanyCode>
        <UserName>${body.UserName}</UserName>
        <Password>${body.Password}</Password>
      </Obj_Login>
      <Obj_SH>
        <CS_CORE_SYS_ID>${body.CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <SH_Name>${body.SH_Name}</SH_Name>
        <SH_Trust_Registered>${body.SH_Trust_Registered}</SH_Trust_Registered>
        <SH_Trust_TypeID>${body.SH_Trust_TypeID}</SH_Trust_TypeID>
        <SH_Jurisdiction_Of_Law>${body.SH_Jurisdiction_Of_Law}</SH_Jurisdiction_Of_Law>
        <SH_Address>${body.SH_Address}</SH_Address>
        <SH_PERCENTAGE>${body.SH_PERCENTAGE}</SH_PERCENTAGE>
        <SH_Trustee_Name>${body.SH_Trustee_Name}</SH_Trustee_Name>
        <SH_Trustee_Type>${body.SH_Trustee_Type}</SH_Trustee_Type>
      </Obj_SH>
    </SAVE_SHAREHOLDER_TRUST>
`;
  console.log(xmlFunction);
  axiosCall(xmlFunction, myCallback);
};
export const SAVE_DIRECTOR_INDAPI = (body, myCallback) => {
  const xmlFunction = `<SAVE_DIRECTOR_IND xmlns="http://tmsapi.org/">
      <Obj_Login>
        <CompanyCode>${body.CompanyCode}</CompanyCode>
        <UserName>${body.UserName}</UserName>
        <Password>${body.Password}</Password>
      </Obj_Login>
      <obj_RP>
        <CS_CORE_SYS_ID>${body.CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <RP_Name_First>${body.RP_Name_First}</RP_Name_First>
        <RP_Name_Last>${body.RP_Name_Last}</RP_Name_Last>
        <RP_Nat_CountryID>${body.RP_Nat_CountryID}</RP_Nat_CountryID>
        <RP_RES_CountryID>${body.RP_RES_CountryID}</RP_RES_CountryID>
        <RP_Occupation>${body.RP_Occupation}</RP_Occupation>
        <RP_ID_TypeID>${body.RP_ID_TypeID}</RP_ID_TypeID>
        <RP_ID_Number>${body.RP_ID_Number}</RP_ID_Number>
        <RP_ID_PlaceOfIssue>${body.RP_ID_PlaceOfIssue}</RP_ID_PlaceOfIssue>
        <RP_ID_ExpiryDate>${body.RP_ID_ExpiryDate}</RP_ID_ExpiryDate>
        <RP_DateofBirth>${body.RP_DateofBirth}</RP_DateofBirth>
        <RP_Address>${body.RP_Address}</RP_Address>
        <RP_Email>${body.RP_Email}</RP_Email>
        <RP_Phone>${body.RP_Phone}</RP_Phone>
        <RP_Place_Birth>${body.RP_Place_Birth}</RP_Place_Birth>
        <RP_City>${body.RP_City}</RP_City>
        <RP_Pep>${body.RP_Pep}</RP_Pep>
        <RP_isRep>${body.RP_isRep}</RP_isRep>
        <RP_isDirector>${body.RP_isDirector}</RP_isDirector>
        <RP_DUAL_NATIONALITY>${body.RP_DUAL_NATIONALITY}</RP_DUAL_NATIONALITY>
      </obj_RP>
    </SAVE_DIRECTOR_IND>
`;
  console.log(xmlFunction);
  axiosCall(xmlFunction, myCallback);
};

export const SAVE_BankAPI = (body, myCallback) => {
  const xmlFunction = `<SAVE_Bank xmlns="http://tmsapi.org/">
      <Obj_Login>
        <CompanyCode>${body.CompanyCode}</CompanyCode>
        <UserName>${body.UserName}</UserName>
        <Password>${body.Password}</Password>
      </Obj_Login>
      <obj_BANK>
        <CS_CORE_SYS_ID>${body.CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <Bank_Name>${body.Bank_Name}</Bank_Name>
        <Bank_Acc_Type>${body.Bank_Acc_Type}</Bank_Acc_Type>
        <Bank_Currency>${body.Bank_Currency}</Bank_Currency>
        <Bank_Acc_Details>${body.Bank_Acc_Details}</Bank_Acc_Details>
        <Bank_Acc_Number>${body.Bank_Acc_Number}</Bank_Acc_Number>
        <Bank_Iban>${body.Bank_Iban}</Bank_Iban>
        <Bank_Swift>${body.Bank_Swift}</Bank_Swift>
        <Bank_Mode_Signatory>${body.Bank_Mode_Signatory}</Bank_Mode_Signatory>
        <Bank_Inernet_banking>${body.Bank_Inernet_banking}</Bank_Inernet_banking>
        <Bank_Signatories>${body.Bank_Signatories}</Bank_Signatories>
      </obj_BANK>
    </SAVE_Bank>
`;
  console.log(xmlFunction);
  axiosCall(xmlFunction, myCallback);
};

export const GET_LOV_DATA_TABLESAPI = (myCallback) => {
  const xmlFunction = `    <GET_LOV_DATA_TABLES xmlns="http://tmsapi.org/" />`;
  // console.log("XMLLLLL", xmlFunction);
  axiosCall(xmlFunction, myCallback);
};
//////////////////**********END**************////////////////////

export const LoginApi = (body, myCallback) => {
  const xmlFunction = `<CUSTOMER_LOGIN_ID_CHECK xmlns="http://tempuri.org/">
  <objLovLogin>
  <Email>${body.Email}</Email>
  <Password>${body.Password}</Password>
  <DeviceID>${body.DeviceID}</DeviceID>
  <OSType>${body.OSType}</OSType>
  <ServerKey>AAAAyWHJSAY:APA91bH7n7CzYydD7ExzZkSXxPx_FkoR8-qqcn816Jq2xYr1fkyLzJzrqVEbKj4xoSqm0YxOkf_Qhtag6OZf_lJuCZ8V8QQKKbb9iw99G1jgFcE9bLAYoq4oS9t6uP_GW9SlQ3H9d2HN</ServerKey>
  <ServerId>864929007622</ServerId>
  </objLovLogin>
</CUSTOMER_LOGIN_ID_CHECK>`;
  console.log(xmlFunction);
  axiosCall(xmlFunction, myCallback);
};

export const SignupApi = (body, myCallback) => {
  const xmlFunction = `<CUSTOMER_SIGNUP xmlns="http://tempuri.org/">
  <objLovLogin>
    <Email>${body.Email}</Email>
    <Password>${body.Password}</Password>
    <DeviceID>${body.DeviceID}</DeviceID>
    <OSType>${body.OSType}</OSType>
    <ServerKey>AAAAyWHJSAY:APA91bH7n7CzYydD7ExzZkSXxPx_FkoR8-qqcn816Jq2xYr1fkyLzJzrqVEbKj4xoSqm0YxOkf_Qhtag6OZf_lJuCZ8V8QQKKbb9iw99G1jgFcE9bLAYoq4oS9t6uP_GW9SlQ3H9d2HN</ServerKey>
    <ServerId>864929007622</ServerId>
  </objLovLogin>
</CUSTOMER_SIGNUP>`;
  console.log(xmlFunction);
  axiosCall(xmlFunction, myCallback);
};
export const OTP_VERIFICATIONAPI = (body, myCallback) => {
  const xmlFunction = `<OTP_VERIFICATION xmlns="http://tempuri.org/">
  <objLovOTP>
    <ROW_ID_GID></ROW_ID_GID>
    <Email>${body.Email}</Email>
    <OTP>${body.OTP}</OTP>
  </objLovOTP>
</OTP_VERIFICATION>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const SEND_OTPAPI = (body, myCallback) => {
  const xmlFunction = `<SEND_OTP xmlns="http://tempuri.org/">
  <objLovOTPMail>
    <ROW_ID_GID></ROW_ID_GID>
    <CUSTOMER_GID></CUSTOMER_GID>
    <Email>${body.Email}</Email>
    <Title></Title>
    <Subject></Subject>
  </objLovOTPMail>
</SEND_OTP>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const UpdatePassApi = (body, myCallback) => {
  const xmlFunction = `<UPDATE_PASSWORD xmlns="http://tempuri.org/">
  <objLovPassword>
    <ROW_ID_GID>${body.ROW_ID_GID}</ROW_ID_GID>
    <Email>${body.Email}</Email>
    <Password>${body.Password}</Password>
  </objLovPassword>
</UPDATE_PASSWORD>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const GETCUSTOMERDETAILSYAPI = (body, myCallback) => {
  const xmlFunction = `<GET_CUSTOMER_DETAILS xmlns="http://tempuri.org/">
  <objLovCustomer>
    <Email>${body.Email}</Email>
    <ROW_ID_GID>${body.ROW_ID_GID}</ROW_ID_GID>
  </objLovCustomer>
</GET_CUSTOMER_DETAILS>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const GETNOTIFICATIONLISTAPI = (body, myCallback) => {
  const xmlFunction = `<GET_NOTIFICATION_LISTING xmlns="http://tempuri.org/">
  <CUSTOMER_GID>${body.CUSTOMER_GID}</CUSTOMER_GID>
  <COMPANY_GID>${body.COMPANY_GID}</COMPANY_GID>
  <AGENT_GID>${body.AGENT_GID}</AGENT_GID>
</GET_NOTIFICATION_LISTING>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const DOCLISTINGAPI = (body, myCallback) => {
  const xmlFunction = `<GET_DOCUMENT_LISTING xmlns="http://tempuri.org/">
  <LOGIN_ID>${body.LOGIN_ID}</LOGIN_ID>
  <CUSTOMER_GID>${body.CUSTOMER_GID}</CUSTOMER_GID>
  <COMPANY_GID>${body.COMPANY_GID}</COMPANY_GID>
  <AGENT_GID>${body.AGENT_GID}</AGENT_GID>
</GET_DOCUMENT_LISTING>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const DOCTypeAPI = (myCallback) => {
  const xmlFunction = '<CMB_DOC_TYPES xmlns="http://tempuri.org/" />';
  axiosCall(xmlFunction, myCallback);
};
export const SAVESUPPORTAPI = (body, myCallback) => {
  const xmlFunction = `<SAVE_SUPPORT xmlns="http://tempuri.org/">
  <CUSTOMER_GID>${body.CUSTOMER_GID}</CUSTOMER_GID>
  <COMPANY_GID>${body.COMPANY_GID}</COMPANY_GID>
  <AGENT_GID>${body.AGENT_GID}</AGENT_GID>
  <CustName>${body.CustName}</CustName>
  <Phone>${body.Phone}</Phone>
  <Description>${body.Description}</Description>
  <RefrenceNo>${body.RefrenceNo}</RefrenceNo>
  <Title>${body.Title}</Title>
</SAVE_SUPPORT>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const CUTOMER_IMGSUBMITAPI = (body, myCallback) => {
  const xmlFunction = `<CUSTOMER_IMG_SUBMIT xmlns="http://tempuri.org/">
  <objLovSaveCustomer>
    <ROW_ID_GID>${body.ROW_ID_GID}</ROW_ID_GID>
    <Email>${body.Email}</Email>
    <FirstName>${body.FirstName}</FirstName>
    <MiddleName>${body.MiddleName}</MiddleName>
    <LastName>${body.LastName}</LastName>
    <Phone>${body.Phone}</Phone>
    <DOB>${body.DOB}</DOB>
    <StreetAddress>${body.StreetAddress}</StreetAddress>
    <City>${body.City}</City>
    <Province>${body.Province}</Province>
    <Postal>${body.Postal}</Postal>
    <nCountry>${body.nCountry}</nCountry>
    <MatchConfidence>${body.MatchConfidence}</MatchConfidence>
    <QrCodeDetail></QrCodeDetail>
    <nID_TYPE>${body.nID_TYPE}</nID_TYPE>
    </objLovSaveCustomer>
</CUSTOMER_IMG_SUBMIT>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const CUTOMER_IMGBASE64API = (body, myCallback) => {
  const xmlFunction = `<CUSTOMER_TEMP_SAVE_DOCUMENT xmlns="http://tempuri.org/">
  <objLovTempmDocument>
    <TypeId>${body.TypeId}</TypeId>
    <TypeName>${body.TypeName}</TypeName>
    <DocTypeId>${body.DocTypeId}</DocTypeId>
    <DocTypeName>${body.DocTypeName}</DocTypeName>
    <Base64>${body.Base64}</Base64>
    <Name>${body.Name}</Name>
    <Remarks>${body.Remarks}</Remarks>
    <ROW_ID_GID>${body.ROW_ID_GID}</ROW_ID_GID>
    <Email>${body.Email}</Email>
  </objLovTempmDocument>
</CUSTOMER_TEMP_SAVE_DOCUMENT>`;
  console.log("XMLLLLL", xmlFunction);
  console.log("CUSTOMER_IMG_BASE64");
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const SAVEDOCONVERIFYAPI = (body, myCallback) => {
  const xmlFunction = `<SAVE_DOCUMENT xmlns="http://tempuri.org/">
  <objLovDocuments>
    <CUSTOMER_GID>${body.CUSTOMER_GID}</CUSTOMER_GID>
    <Email>${body.Email}</Email>
    <PageName>${body.PageName}</PageName>
    <Docs>
      <LovDocument>
        <TypeId>${body.TypeId}</TypeId>
        <TypeName>${body.TypeName}</TypeName>
        <DocTypeId>${body.DocTypeId}</DocTypeId>
            <DocTypeName>${body.DocTypeName}</DocTypeName>
        <Base64>${body.Base64}</Base64>
        <Name>${body.Name}</Name>
        <Remarks>${body.Remarks}</Remarks>
      </LovDocument>
    </Docs>
  </objLovDocuments>
</SAVE_DOCUMENT>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const CMB_Appointment = (myCallback) => {
  const xmlFunction = ` <CMB_AppointmentTypes xmlns="http://tempuri.org/" />`;
  console.log("XMLLLLL", xmlFunction);
  axiosCall(xmlFunction, myCallback);
};

export const GETCOMPDETAILS = (myCallback) => {
  const xmlFunction = `<get_Comp_Details xmlns="http://tempuri.org/" />
  `;
  console.log("XMLLLLL", xmlFunction);
  axiosCall(xmlFunction, myCallback);
};

export const GET_COMP_N_CUSTOMER_DETAILSAPI = (body, myCallback) => {
  const xmlFunction = `<GET_COMP_N_CUSTOMER_DETAILS xmlns="http://tmsapi.org/">
      <E_KYC_KEY>${body.E_KYC_KEY}</E_KYC_KEY>
      <L_CUSTOMER_GID>${body.L_CUSTOMER_GID}</L_CUSTOMER_GID>
      <COMPANY_GID>${body.COMPANY_GID}</COMPANY_GID>
      <AGENT_GID>${body.AGENT_GID}</AGENT_GID>
    </GET_COMP_N_CUSTOMER_DETAILS>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const GET_DueDiligenceTypes_E_KYCAPI = (body, myCallback) => {
  const xmlFunction = `<GET_DueDiligenceTypes_E_KYC xmlns="http://tmsapi.org/">
      <E_KYC_KEY>${body.E_KYC_KEY}</E_KYC_KEY>
    </GET_DueDiligenceTypes_E_KYC>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const GET_KYC_REALATIONSAPI = (body, myCallback) => {
  const xmlFunction = `<GET_KYC_REALATIONS xmlns="http://tmsapi.org/">
      <E_KYC_KEY>${body.E_KYC_KEY}</E_KYC_KEY>
      <L_CUSTOMER_GID>${body.L_CUSTOMER_GID}</L_CUSTOMER_GID>
      <COMPANY_GID>${body.COMPANY_GID}</COMPANY_GID>
      <AGENT_GID>${body.AGENT_GID}</AGENT_GID>
      <isOnlyRemaining>${body.isOnlyRemaining}</isOnlyRemaining>
    </GET_KYC_REALATIONS>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const GET_CUSTOMER_KYC_QUESTIONS_E_KYCAPI = (body, myCallback) => {
  const xmlFunction = `<GET_CUSTOMER_KYC_QUESTIONS_E_KYC xmlns="http://tmsapi.org/">
      <E_KYC_KEY>${body.E_KYC_KEY}</E_KYC_KEY>
      <nDueDiligenceType>${body.nDueDiligenceType}</nDueDiligenceType>
      <nEntity>${body.nEntity}</nEntity>
      <REF_TYP_ID>${body.REF_TYP_ID}</REF_TYP_ID>
      <REFERENCE_GID>${body.REFERENCE_GID}</REFERENCE_GID>
      <L_CUSTOMER_GID>${body.L_CUSTOMER_GID}</L_CUSTOMER_GID>
      <COMPANY_GID>${body.COMPANY_GID}</COMPANY_GID>
      <AGENT_GID>${body.AGENT_GID}</AGENT_GID>zz
    </GET_CUSTOMER_KYC_QUESTIONS_E_KYC>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const GET_CUSTOMER_KYC_QUESTIONSAPI = (body, myCallback) => {
  const xmlFunction = `<GET_CUSTOMER_KYC_QUESTIONS xmlns="http://tmsapi.org/">
      <Obj_Login>
        <CompanyCode>${body.CompanyCode}</CompanyCode>
        <UserName>${body.UserName}</UserName>
        <Password>${body.Password}</Password>
      </Obj_Login>
      <ObjShortCustomer>
        <CS_CORE_SYS_ID>${body.CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <DueDiligenceType>${body.DueDiligenceType}</DueDiligenceType>
      </ObjShortCustomer>
      <ObjShortShareholderLegal>
        <CS_CORE_SYS_ID>${body.CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <Name>${body.Name}</Name>
        <LicenseNumber>${body.LicenseNumber}</LicenseNumber>
        <DueDiligenceType>${body.DueDiligenceType}</DueDiligenceType>
      </ObjShortShareholderLegal>
      <ObjShortShareholderIndividual>
        <CS_CORE_SYS_ID>${body.CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <Name>${body.Name}</Name>
        <IdNumber>${body.IdNumber}</IdNumber>
        <DueDiligenceType>${body.DueDiligenceType}</DueDiligenceType>
      </ObjShortShareholderIndividual>
      <ObjShortShareholderTrust>
        <CS_CORE_SYS_ID>${body.CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <Name>${body.Name}</Name>
        <DueDiligenceType>${body.DueDiligenceType}</DueDiligenceType>
      </ObjShortShareholderTrust>
      <ObjShortDirector>
        <CS_CORE_SYS_ID>${body.CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <Name>${body.Name}</Name>
        <IdNumber>${body.IdNumber}</IdNumber>
        <DueDiligenceType>${body.DueDiligenceType}</DueDiligenceType>
      </ObjShortDirector>
      <ObjShortUBO>
        <CS_CORE_SYS_ID>${body.CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <Name>${body.Name}</Name>
        <IdNumber>${body.IdNumber}</IdNumber>
        <DueDiligenceType>${body.DueDiligenceType}</DueDiligenceType>
      </ObjShortUBO>
      <ObjShortBANK>
        <CS_CORE_SYS_ID>${body.CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <Name>${body.Name}</Name>
        <AccountNumber>${body.AccountNumber}</AccountNumber>
        <DueDiligenceType>${body.DueDiligenceType}</DueDiligenceType>
      </ObjShortBANK>
    </GET_CUSTOMER_KYC_QUESTIONS>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const SAVE_DOCUMENT_E_KYCAPI = (body, myCallback) => {
  const xmlFunction = `<SAVE_DOCUMENT_E_KYC xmlns="http://tmsapi.org/">
      <E_KYC_KEY>${body.E_KYC_KEY}</E_KYC_KEY>
      <Obj_Docs>
        <DocumentSave_E_KYC>
          <CUSTOMER_GID>${body.CUSTOMER_GID}</CUSTOMER_GID>
          <Document_NO>${body.Document_NO}</Document_NO>
          <Document_issue_Date>${body.Document_issue_Date}</Document_issue_Date>
          <Document_expiry_Date>${body.Document_expiry_Date}</Document_expiry_Date>
          <doc_MASTER_DETAILS>${body.doc_MASTER_DETAILS}</doc_MASTER_DETAILS>
          <remarks>${body.remarks}</remarks>
          <doc_name>${body.doc_name}</doc_name>
          <doc_Byte>${body.doc_Byte}</doc_Byte>
          <doc_Base64>${body.doc_Base64}</doc_Base64>
        </DocumentSave_E_KYC>
      </Obj_Docs>
    </SAVE_DOCUMENT_E_KYC>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const SAVE_CUSTOMER_DOCUMENT_IIAPI = (body, myCallback) => {
  const xmlFunction = `<SAVE_CUSTOMER_DOCUMENT_II xmlns="http://tmsapi.org/">
      <E_KYC_KEY>${body.E_KYC_KEY}</E_KYC_KEY>
      <Obj_Docs>
        <DocumentSave_II>
          <CUSTOMER_GID>${body.CUSTOMER_GID}</CUSTOMER_GID>
          <Document_NO>${body.Document_NO}</Document_NO>
          <Document_issue_Date>${body.Document_issue_Date}</Document_issue_Date>
          <Document_expiry_Date>${body.Document_expiry_Date}</Document_expiry_Date>
          <doc_MASTER_DETAILS>${body.doc_MASTER_DETAILS}</doc_MASTER_DETAILS>
          <remarks>${body.remarks}</remarks>
          <doc_name>${body.doc_name}</doc_name>
          <doc_Base64>${body.doc_Base64}</doc_Base64>
          <nDocId>${body.nDocId}</nDocId>
          <filePath>${body.filePath}</filePath>
        </DocumentSave_II>
      </Obj_Docs>
    </SAVE_CUSTOMER_DOCUMENT_II>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const UPDATE_KYC_STATUSAPI = (body, myCallback) => {
  const xmlFunction = `<UPDATE_KYC_STATUS xmlns="http://tmsapi.org/">
      <E_KYC_KEY>${body.E_KYC_KEY}</E_KYC_KEY>
      <KYC_STATUS_ID>${body.KYC_STATUS_ID}</KYC_STATUS_ID>
      <L_CUSTOMER_GID>${body.L_CUSTOMER_GID}</L_CUSTOMER_GID>
      <COMPANY_GID>${body.COMPANY_GID}</COMPANY_GID>
      <AGENT_GID>${body.AGENT_GID}</AGENT_GID>
    </UPDATE_KYC_STATUS>`;
  console.log("XMLLLLL", xmlFunction);
  console.log(body);
  axiosCall(xmlFunction, myCallback);
};
export const SAVE_CUSTOMER_KYC_ANSWERS_E_KYCAPI = (body, myCallback) => {
  console.log("@FFFFFFFFFFFFFFFF", body.kycQstns);
  console.log("@FFFFFFFFFFFFFFFF", body.kycQstns);

  const xmlFunction = `
    <SAVE_CUSTOMER_KYC_ANSWERS_E_KYC xmlns="http://tmsapi.org/">
  <E_KYC_KEY>${body.E_KYC_KEY || ""}</E_KYC_KEY>
  <nDueDiligenceType>${body.nDueDiligenceType || ""}</nDueDiligenceType>
  <nEntity>${body.nEntity || ""}</nEntity>
  <REF_TYP_ID>${body.REF_TYP_ID || ""}</REF_TYP_ID>
  <REFERENCE_GID>${body.REFERENCE_GID || ""}</REFERENCE_GID>
  <L_CUSTOMER_GID>${body.L_CUSTOMER_GID || ""}</L_CUSTOMER_GID>
  <COMPANY_GID>${body.COMPANY_GID || ""}</COMPANY_GID>
  <AGENT_GID>${body.AGENT_GID || ""}</AGENT_GID>
  <kycQstns>
    ${body.kycQstns
      ?.map(
        (category) => `
      <KYCQstnCategory>
        <CategoryGID>${category.CategoryGID || ""}</CategoryGID>
        <Category>${category.Category || ""}</Category>
        ${category.questions
          ?.map(
            (question) => `
          <KYCQstnDetails>
            <QuestionGID>${question.QuestionGID || ""}</QuestionGID>
            <Question>${question.Question || ""}</Question>
            <Yes>${question.Yes}</Yes>
            <No>${question.No}</No>
            <NA>${question.NA}</NA>
            <Notes>${question.Notes}</Notes>
          </KYCQstnDetails>
        `
          )
          .join("")}
      </KYCQstnCategory>
    `
      )
      .join("")}
  </kycQstns>
</SAVE_CUSTOMER_KYC_ANSWERS_E_KYC>

  `;

  console.log("Generated XML:", xmlFunction);
  axiosCall(xmlFunction, myCallback);
};

// Define other API functions in a similar way...

// Example usage:
// LoginApi(
//   {
//     Email: "example@email.com",
//     Password: "password",
//     DeviceID: "device_id",
//     OSType: "OS_type",
//   },
//   (response) => {
//     console.log(response);
//   }
// );
