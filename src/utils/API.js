import axios from "axios";
import { URL } from "../stores/Helpers/UserHelper";

// export async function GetBeneficiaries(CS_CLIENT_NUMBER) {
//   console.log('CS_CLIENT_NUMBERGETBENE', CS_CLIENT_NUMBER);
//   let xmls = `<?xml version="1.0" encoding="utf-8"?>
//     <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
//       <soap:Body>
//         <GetBeneficiaries xmlns="http://tempuri.org/">
//           <CS_CLIENT_NUMBER>${CS_CLIENT_NUMBER}</CS_CLIENT_NUMBER>
//         </GetBeneficiaries>
//       </soap:Body>
//     </soap:Envelope>`;
//   console.log('GetBeneficiaries', xmls);
//   return callFunction(xmls).then(function (data) {
//     return data;
//   });
// }

export async function GetAgents(currencyId, agent_GUID) {
  let xmls =
    '<?xml version="1.0" encoding="utf-8"?>\
  <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\
   xmlns:xsd="http://www.w3.org/2001/XMLSchema"\
    xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">\
    <soap:Body>\
      <CMB_BankAssociate xmlns="http://tempuri.org/">\
        <currencyId>' +
    currencyId +
    "</currencyId>\
        <agent_GUID>" +
    agent_GUID +
    "</agent_GUID>\
      </CMB_BankAssociate>\
    </soap:Body>\
  </soap:Envelope>";
  return callFunction(xmls).then(function (data) {
    return data;
  });
}

export async function GetCustomerBankAcccounts(
  strCustID_GID,
  B_SortbyLastUsed
) {
  let xmls =
    '<?xml version="1.0" encoding="utf-8"?>\
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\
     xmlns:xsd="http://www.w3.org/2001/XMLSchema"\
      xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">\
      <soap:Body>\
        <GetCustomerBankAcccounts xmlns="http://tempuri.org/">\
          <strCustID_GID>' +
    strCustID_GID +
    "</strCustID_GID>\
          <B_SortbyLastUsed>" +
    B_SortbyLastUsed +
    "</B_SortbyLastUsed>\
        </GetCustomerBankAcccounts>\
      </soap:Body>\
    </soap:Envelope>";
  return callFunction(xmls).then(function (data) {
    return data;
  });
}

export async function GetCustomerCrdtCardDetails(
  strCustID_GID,
  B_SortbyLastUsed
) {
  let xmls =
    '<?xml version="1.0" encoding="utf-8"?>\
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\
     xmlns:xsd="http://www.w3.org/2001/XMLSchema"\
      xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">\
      <soap:Body>\
        <GetCustomerCrdtCardDetails xmlns="http://tempuri.org/">\
          <strCustID_GID>' +
    strCustID_GID +
    "</strCustID_GID>\
          <B_SortbyLastUsed>" +
    B_SortbyLastUsed +
    "</B_SortbyLastUsed>\
        </GetCustomerCrdtCardDetails>\
      </soap:Body>\
    </soap:Envelope>";
  return callFunction(xmls).then(function (data) {
    return data;
  });
}

export async function GetRates(currencyID) {
  const xmls = `<?xml version="1.0" encoding="utf-8"?>
  <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
    <soap:Body>
      <GetRate xmlns="http://tempuri.org/">
        <CurrencyID>${currencyID}</CurrencyID>
      </GetRate>
    </soap:Body>
  </soap:Envelope>`;
  console.log(xmls);
  return callFunction(xmls).then(function (data) {
    return data;
  });
}
export async function GetCMB_DispositionOfFund() {
  let xmls = `<?xml version="1.0" encoding="utf-8"?>
  <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
    <soap:Body>
      <CMB_DispositionOfFund xmlns="http://tempuri.org/" />
    </soap:Body>
  </soap:Envelope>`;
  console.log("CMB_DispositionOfFund", xmls);
  return callFunction(xmls).then(function (data) {
    return data;
  });
}
export async function GetTransactionTypes() {
  let xmls = `<?xml version="1.0" encoding="utf-8"?>
   <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
     <soap:Body>
       <CMB_TransactionTypes xmlns="http://tempuri.org/" />
     </soap:Body>
   </soap:Envelope>`;
  console.log("CMB_TransactionTypes", xmls);
  return callFunction(xmls).then(function (data) {
    return data;
  });
}

export async function SendOTP(
  CustomerLoginName,
  Password,
  CustomerRegisteredPhone
) {
  let xmls = `<?xml version="1.0" encoding="utf-8"?>\
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\
     xmlns:xsd="http://www.w3.org/2001/XMLSchema"\
      xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">\
      <soap:Body>\
        <SendOTP xmlns="http://tempuri.org/">\
          <objCSLogin>\
            <CustomerLoginName>${CustomerLoginName}</CustomerLoginName>\
            <Password>${Password}</Password>\
            <CustomerRegisteredPhone>${CustomerRegisteredPhone}</CustomerRegisteredPhone>\
          </objCSLogin>\
        </SendOTP>\
      </soap:Body>\
    </soap:Envelope>`;
  return callFunction(xmls).then(function (data) {
    return data;
  });
}

export async function OtpVerification(body) {
  let xmls = `<?xml version="1.0" encoding="utf-8"?>
  <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
    <soap:Body>
      <OTP_VERIFICATION xmlns="http://tempuri.org/">
        <objLovOTP>
          <ROW_ID_GID>${body.ROW_ID_GID}</ROW_ID_GID>
          <Email>${body.Email}</Email>
          <OTP>${body.OTP}</OTP>
        </objLovOTP>
      </OTP_VERIFICATION>
    </soap:Body>
  </soap:Envelope>`;
  console.log({ xmls });
  return callFunction(xmls).then(function (data) {
    return data;
  });
}

export async function VerifyOTP(
  CustomerLoginName,
  Password,
  CustomerRegisteredPhone,
  strOTP
) {
  let xmls =
    '<?xml version="1.0" encoding="utf-8"?>\
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\
     xmlns:xsd="http://www.w3.org/2001/XMLSchema"\
      xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">\
      <soap:Body>\
        <VerifyOTP xmlns="http://tempuri.org/">\
          <objCSLogin>\
            <CustomerLoginName>' +
    CustomerLoginName +
    "</CustomerLoginName>\
            <Password>" +
    Password +
    "</Password>\
            <CustomerRegisteredPhone>" +
    CustomerRegisteredPhone +
    "</CustomerRegisteredPhone>\
          </objCSLogin>\
          <strOTP>" +
    strOTP +
    "</strOTP>\
        </VerifyOTP>\
      </soap:Body>\
    </soap:Envelope>";
  return callFunction(xmls).then(function (data) {
    return data;
  });
}

export async function ChangePassword(
  CustomerLoginName,
  Password,
  CustomerRegisteredPhone
) {
  let xmls =
    '<?xml version="1.0" encoding="utf-8"?>\
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\
     xmlns:xsd="http://www.w3.org/2001/XMLSchema"\
      xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">\
      <soap:Body>\
        <ChangePassword xmlns="http://tempuri.org/">\
          <objCSLogin>\
            <CustomerLoginName>' +
    CustomerLoginName +
    "</CustomerLoginName>\
            <Password>" +
    Password +
    "</Password>\
            <CustomerRegisteredPhone>" +
    CustomerRegisteredPhone +
    "</CustomerRegisteredPhone>\
          </objCSLogin>\
        </ChangePassword>\
      </soap:Body>\
    </soap:Envelope>";
  return callFunction(xmls).then(function (data) {
    return data;
  });
}
export async function GetCurrencies() {
  let xmls = `<?xml version="1.0" encoding="utf-8"?>
  <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
      <soap:Body>
          <GetCurrencies xmlns="http://tempuri.org/" />
      </soap:Body>
  </soap:Envelope>`;
  console.log("GetCurrencies", xmls);
  return callFunction(xmls).then(function (data) {
    return data;
  });
}
export async function UpdatefcmToken(Cust_Login_Details_GUID, FcmToken) {
  let xmls =
    '<?xml version="1.0" encoding="utf-8"?>\
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\
     xmlns:xsd="http://www.w3.org/2001/XMLSchema"\
      xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">\
      <soap:Body>\
        <UpdatefcmToken xmlns="http://tempuri.org/">\
          <Cust_Login_Details_GUID>' +
    Cust_Login_Details_GUID +
    "</Cust_Login_Details_GUID>\
          <FcmToken>" +
    FcmToken +
    "</FcmToken>\
        </UpdatefcmToken>\
      </soap:Body>\
    </soap:Envelope>";
  return callFunction(xmls).then(function (data) {
    return data;
  });
}
export async function RegisterCustomerNew(
  tokenInfo,
  CustomerLoginName,
  Password,
  CustomerRegisteredPhone,
  agent_GUID,
  S_CustName,
  imagedata1,
  imagedata
) {
  const token = tokenInfo ? tokenInfo.token : "";
  const os = tokenInfo ? tokenInfo.os : "";
  const xmls = `<?xml version="1.0" encoding="utf-8"?>
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
      <soap:Body>
      <RegisterCustomerNew xmlns="http://tempuri.org/">
        <objCSLogin>
          <CustomerLoginName>${CustomerLoginName}</CustomerLoginName>
          <Password>${Password}</Password>
          <CustomerRegisteredPhone>${CustomerRegisteredPhone}</CustomerRegisteredPhone>
          <Agent_GUID>${agent_GUID}</Agent_GUID>
          <Device_Token>${token}</Device_Token>
          <OS_Type>${os}</OS_Type>
        </objCSLogin>
        <S_CustName>${S_CustName}</S_CustName>
      </RegisterCustomerNew>
      </soap:Body>
    </soap:Envelope>`;
  console.log(xmls);
  return callFunction(xmls).then(function (data) {
    console.log(data);
    return data;
  });
}
export async function Send_OTP(
  body,
  ROW_ID_GID = "",
  CUSTOMER_GID = "",
  Title = "",
  Subject = ""
) {
  let xmls =
    '<?xml version="1.0" encoding="utf-8"?>\
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\
     xmlns:xsd="http://www.w3.org/2001/XMLSchema"\
     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">\
      <soap:Body>\
        <SEND_OTP xmlns="http://tempuri.org/">\
          <objLovOTPMail>\
            <ROW_ID_GID>' +
    ROW_ID_GID +
    "</ROW_ID_GID>\
            <CUSTOMER_GID>" +
    CUSTOMER_GID +
    "</CUSTOMER_GID>\
            <Email>" +
    body.Email +
    "</Email>\
            <Title>" +
    Title +
    "</Title>\
            <Subject>" +
    Subject +
    "</Subject>\
          </objLovOTPMail>\
        </SEND_OTP>\
      </soap:Body>\
    </soap:Envelope>";
  console.log("OTP>>>>>", xmls);
  return callFunction(xmls).then(function (data) {
    return data;
  });
}

///////////////////////DNFBPS API'S STARTED//////////////////////

export async function SENT_MAIL(
  CompanyCode,
  UserName,
  Password,
  Email,
  OTP,
  ClientName,
  Title,
  Subject,
  Body
) {
  let xmls = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <SENT_MAIL xmlns="http://tmsapi.org/">
      <Obj_Login>
        <CompanyCode>${CompanyCode}</CompanyCode>
        <UserName>${UserName}</UserName>
        <Password>${Password}</Password>
      </Obj_Login>
      <Obj_OTP>
        <Email>${Email}</Email>
        <OTP>${OTP}</OTP>
        <ClientName>${ClientName}</ClientName>
        <Title>${Title}</Title>
        <Subject>${Subject}</Subject>
        <Body>${Body}</Body>
      </Obj_OTP>
    </SENT_MAIL>
  </soap:Body>
</soap:Envelope>`;
  return callFunction(xmls).then(function (data) {
    console.log("apiReq", xmls);
    console.log("api-Dat", data);
    return data;
  });
}
export async function SAVE_CUSTOMER_INDIVIDUAL(
  CompanyCode,
  UserName,
  Password,
  CS_CORE_SYS_ID,
  CS_FIRST_NAME,
  CS_LAST_NAME,
  CS_DATE_OF_BIRTH,
  CS_CNTRY_OF_NAT,
  CS_ID_TYPE,
  CS_ID_NUMBER,
  CS_ISSUE_DATE,
  CS_EXPIRY_DATE,
  CS_SOF,
  CS_EMAIL,
  CS_PHONE,
  CS_ADDRESS,
  CS_OCCUPATION,
  CS_SOW,
  CS_PEP,
  CS_CITY,
  CS_RESIDENCY_STATUS,
  CS_COUNTRY_OF_BIRTH,
  CS_CNTRY_OF_DUAL_NATIONALITY,
  CS_PROFESSION
) {
  let xmls = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <SAVE_CUSTOMER_INDIVIDUAL xmlns="http://tmsapi.org/">
      <Obj_Login>
        <CompanyCode>${CompanyCode}</CompanyCode>
        <UserName>${UserName}</UserName>
        <Password>${Password}</Password>
      </Obj_Login>
      <Obj_CS>
        <CS_CORE_SYS_ID>${CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <CS_FIRST_NAME>${CS_FIRST_NAME}</CS_FIRST_NAME>
        <CS_LAST_NAME>${CS_LAST_NAME}</CS_LAST_NAME>
        <CS_DATE_OF_BIRTH>${CS_DATE_OF_BIRTH}</CS_DATE_OF_BIRTH>
        <CS_CNTRY_OF_NAT>${CS_CNTRY_OF_NAT}</CS_CNTRY_OF_NAT>
        <CS_ID_TYPE>${CS_ID_TYPE}</CS_ID_TYPE>
        <CS_ID_NUMBER>${CS_ID_NUMBER}</CS_ID_NUMBER>
        <CS_ISSUE_DATE>${CS_ISSUE_DATE}</CS_ISSUE_DATE>
        <CS_EXPIRY_DATE>${CS_EXPIRY_DATE}</CS_EXPIRY_DATE>
        <CS_SOF>${CS_SOF}</CS_SOF>
        <CS_EMAIL>${CS_EMAIL}</CS_EMAIL>
        <CS_PHONE>${CS_PHONE}</CS_PHONE>
        <CS_ADDRESS>${CS_ADDRESS}</CS_ADDRESS>
        <CS_OCCUPATION>${CS_OCCUPATION}</CS_OCCUPATION>
        <CS_SOW>${CS_SOW}</CS_SOW>
        <CS_PEP>${CS_PEP}</CS_PEP>
        <CS_CITY>${CS_CITY}</CS_CITY>
        <CS_RESIDENCY_STATUS>${CS_RESIDENCY_STATUS}</CS_RESIDENCY_STATUS>
        <CS_COUNTRY_OF_BIRTH>${CS_COUNTRY_OF_BIRTH}</CS_COUNTRY_OF_BIRTH>
        <CS_CNTRY_OF_DUAL_NATIONALITY>${CS_CNTRY_OF_DUAL_NATIONALITY}</CS_CNTRY_OF_DUAL_NATIONALITY>
        <CS_PROFESSION>${CS_PROFESSION}</CS_PROFESSION>
      </Obj_CS>
    </SAVE_CUSTOMER_INDIVIDUAL>
  </soap:Body>
</soap:Envelope>`;
  return callFunction(xmls).then(function (data) {
    console.log(xmls);
    console.log(data);
    return data;
  });
}
export async function SAVE_CUSTOMER_LEGAL(
  CompanyCode,
  UserName,
  Password,
  CS_CORE_SYS_ID,
  CS_LEGAL_NAME,
  CS_DATE_OF_INC,
  CS_CNTRY_OF_INC,
  CS_ID_NUMBER,
  CS_ISSUE_DATE,
  CS_EXPIRY_DATE,
  CS_EMAIL,
  CS_PHONE,
  CS_ADDRESS,
  CS_CITY,
  CS_TRN_NUMBER,
  CS_ADDRESS_EXPIRY_DATE,
  CS_MANAGEMENT_COMPANY,
  CS_BS_ACTICITY,
  CS_OP_CNTRY,
  CS_OTHER_DETAILS,
  CS_CNTRY_OF_SOF,
  CS_RESIDENCY_STATUS,
  CS_LICENSE_CATEGORY,
  CS_JURISDICTION
) {
  let xmls = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <SAVE_CUSTOMER_LEGAL xmlns="http://tmsapi.org/">
      <Obj_Login>
        <CompanyCode>${CompanyCode}</CompanyCode>
        <UserName>${UserName}</UserName>
        <Password>${Password}</Password>
      </Obj_Login>
      <Obj_CS>
        <CS_CORE_SYS_ID>${CS_CORE_SYS_ID}</CS_CORE_SYS_ID>
        <CS_LEGAL_NAME>${CS_LEGAL_NAME}</CS_LEGAL_NAME>
        <CS_DATE_OF_INC>${CS_DATE_OF_INC}</CS_DATE_OF_INC>
        <CS_CNTRY_OF_INC>${CS_CNTRY_OF_INC}</CS_CNTRY_OF_INC>
        <CS_LICENSE_TYPE>${CS_CORE_SYS_ID}</CS_LICENSE_TYPE>
        <CS_ID_NUMBER>${CS_ID_NUMBER}</CS_ID_NUMBER>
        <CS_ISSUE_DATE>${CS_ISSUE_DATE}</CS_ISSUE_DATE>
        <CS_EXPIRY_DATE>${CS_EXPIRY_DATE}</CS_EXPIRY_DATE>
        <CS_SOF>${CS_CORE_SYS_ID}</CS_SOF>
        <CS_EMAIL>${CS_EMAIL}</CS_EMAIL>
        <CS_PHONE>${CS_PHONE}</CS_PHONE>
        <CS_ADDRESS>${CS_ADDRESS}</CS_ADDRESS>
        <CS_CITY>${CS_CITY}</CS_CITY>
        <CS_TRN_NUMBER>${CS_TRN_NUMBER}</CS_TRN_NUMBER>
        <CS_ADDRESS_EXPIRY_DATE>${CS_ADDRESS_EXPIRY_DATE}</CS_ADDRESS_EXPIRY_DATE>
        <CS_MANAGEMENT_COMPANY>${CS_MANAGEMENT_COMPANY}</CS_MANAGEMENT_COMPANY>
        <CS_BS_ACTICITY>${CS_BS_ACTICITY}</CS_BS_ACTICITY>
        <CS_OP_CNTRY>${CS_OP_CNTRY}</CS_OP_CNTRY>
        <CS_OTHER_DETAILS>${CS_OTHER_DETAILS}</CS_OTHER_DETAILS>
        <CS_CNTRY_OF_SOF>${CS_CNTRY_OF_SOF}</CS_CNTRY_OF_SOF>
        <CS_RESIDENCY_STATUS>${CS_RESIDENCY_STATUS}</CS_RESIDENCY_STATUS>
        <CS_LICENSE_CATEGORY>${CS_LICENSE_CATEGORY}</CS_LICENSE_CATEGORY>
        <CS_JURISDICTION>${CS_JURISDICTION}</CS_JURISDICTION>
      </Obj_CS>
    </SAVE_CUSTOMER_LEGAL>
  </soap:Body>
</soap:Envelope>`;
  return callFunction(xmls).then(function (data) {
    console.log(xmls);
    console.log(data);
    return data;
  });
}

//////////////////**********END**************////////////////////
export async function SaveFwdSalePurFCY(
  B_IsSale,
  I_CurrecyID,
  D_Rate,
  D_FCAmount,
  agent_GUID,
  login_GUID,
  Cust_Login_Details_GUID,
  DT_Maturitydate,
  RefrenceNo
) {
  let xmls =
    '<?xml version="1.0" encoding="utf-8"?>\
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\
     xmlns:xsd="http://www.w3.org/2001/XMLSchema"\
      xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">\
      <soap:Body>\
        <SaveFCYTransaction xmlns="http://tempuri.org/">\
          <B_IsSale>' +
    B_IsSale +
    "</B_IsSale>\
          <I_CurrecyID>" +
    I_CurrecyID +
    "</I_CurrecyID>\
          <D_Rate>" +
    D_Rate +
    "</D_Rate>\
          <D_FCAmount>" +
    D_FCAmount +
    "</D_FCAmount>\
          <agent_GUID>" +
    agent_GUID +
    "</agent_GUID>\
          <login_GUID>" +
    login_GUID +
    "</login_GUID>\
          <Cust_Login_Details_GUID>" +
    Cust_Login_Details_GUID +
    "</Cust_Login_Details_GUID>\
          <DT_Maturitydate>" +
    DT_Maturitydate +
    "</DT_Maturitydate>\
    <RefrenceNo>" +
    RefrenceNo +
    "</RefrenceNo>\
        </SaveFCYTransaction>\
      </soap:Body>\
    </soap:Envelope>";
  return callFunction(xmls).then(function (data) {
    return data;
  });
}
// export async function SaveROApplication(
//   S_BeneID_GID,
//   rate_2,
//   amt_fc,
//   amt_lc,
//   commission,
//   D_Total_LC,
//   roundedAmount,
//   roundedBy,
//   dispositionoffund,
//   ClientNumber,
//   currencyID,
// ) {
//   let xmls = `<?xml version="1.0" encoding="utf-8"?>
//   <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
//     <soap:Body>
//       <SaveROApplication xmlns="http://tempuri.org/">
//         <CS_CLIENT_NUMBER>${ClientNumber}</CS_CLIENT_NUMBER>
//         <objtrans>
//           <BeneID_GID>${S_BeneID_GID}</BeneID_GID>
//           <CCY>${currencyID}</CCY>
//           <Rate>${rate_2}</Rate>
//           <AmountFC>${amt_fc}</AmountFC>
//           <AmountLC>${roundedAmount}</AmountLC>
//           <Commission>${commission}</Commission>
//           <AmountTotalLC>${D_Total_LC}</AmountTotalLC>
//           <Rounded_By>${roundedBy}</Rounded_By>
//           <DispositionOfFund>${dispositionoffund}</DispositionOfFund>
//           <OtherDisposition></OtherDisposition>
//         </objtrans>
//       </SaveROApplication>
//     </soap:Body>
//   </soap:Envelope>`;
//   return callFunction(xmls).then(function (data) {
//     console.log('SaveROApplication', xmls);
//     return data;
//   });
// }
export async function SaveDocument(
  agent_GUID,
  login_GUID,
  Cust_Login_Details_GUID,
  Doc_TypeID,
  Remarks,
  Images,
  name
) {
  let xmls = `<?xml version="1.0" encoding="utf-8"?>
  <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
    <soap:Body>
      <SaveDocument xmlns="http://tempuri.org/">
        <agent_GUID>${agent_GUID}</agent_GUID>
        <login_GUID>${login_GUID}</login_GUID>
        <Cust_Login_Details_GUID>${Cust_Login_Details_GUID}</Cust_Login_Details_GUID>
        <Doc_TypeID>${Doc_TypeID}</Doc_TypeID>
        <Remarks>${Remarks}</Remarks>
        <Doc_name>${name}</Doc_name>
        <ImgBase64>
          <string>${Images}</string>
        </ImgBase64>
      </SaveDocument>
    </soap:Body>
  </soap:Envelope>`;

  return callFunction(xmls).then(function (data) {
    console.log(xmls);
    return data;
  });
}

export async function SaveROApplication_Bank(
  strCustID_GID,
  strCustID_Det_GID,
  S_BeneID_App,
  I_CcyID,
  D_Rate,
  D_Rate_2,
  D_FCAmount,
  D_LCAmount,
  D_Commission,
  D_Vat_Percent,
  D_vat_Amount,
  D_Total_LC,
  S_AssociateName,
  I_SOURCE_OF_FUND_ID,
  I_PURPOSE_ID,
  S_Transaction_Type,
  S_SenderPayMode,
  imgBase64StringData_Invoice,
  BANK_CODE,
  BRANCH_NAME,
  BANK_NAME,
  ACC_NO,
  BankInfoID
) {
  let BANK_CONTACTS = "sharjah";

  let xmls =
    '<?xml version="1.0" encoding="utf-8"?>\
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\
     xmlns:xsd="http://www.w3.org/2001/XMLSchema"\
      xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">\
      <soap:Body>\
        <SaveROApplication_BNK xmlns="http://tempuri.org/">\
          <strCustID_GID>' +
    strCustID_GID +
    "</strCustID_GID>\
          <strCustID_Det_GID>" +
    strCustID_Det_GID +
    "</strCustID_Det_GID>\
          <S_BeneID_App>" +
    S_BeneID_App +
    "</S_BeneID_App>\
          <I_CcyID>" +
    I_CcyID +
    "</I_CcyID>\
          <D_Rate>" +
    D_Rate +
    "</D_Rate>\
          <D_Rate_2>" +
    D_Rate_2 +
    "</D_Rate_2>\
          <D_FCAmount>" +
    D_FCAmount +
    "</D_FCAmount>\
          <D_LCAmount>" +
    D_LCAmount +
    "</D_LCAmount>\
          <D_Commission>" +
    D_Commission +
    "</D_Commission>\
          <D_Vat_Percent>" +
    D_Vat_Percent +
    "</D_Vat_Percent>\
          <D_vat_Amount>" +
    D_vat_Amount +
    "</D_vat_Amount>\
          <D_Total_LC>" +
    D_Total_LC +
    "</D_Total_LC>\
          <S_AssociateName>" +
    S_AssociateName +
    "</S_AssociateName>\
          <S_SOURCE_OF_FUND_ID>" +
    I_SOURCE_OF_FUND_ID +
    "</S_SOURCE_OF_FUND_ID>\
          <S_PURPOSE_ID>" +
    I_PURPOSE_ID +
    "</S_PURPOSE_ID>\
          <S_Transaction_Type>" +
    S_Transaction_Type +
    "</S_Transaction_Type>\
          <S_SenderPayMode>" +
    S_SenderPayMode +
    "</S_SenderPayMode>\
          <imgBase64StringData_Invoice>" +
    imgBase64StringData_Invoice +
    "</imgBase64StringData_Invoice>\
    <O_PayModeInfo>\
    <BankInfoID>" +
    BankInfoID +
    "</BankInfoID>\
    <BANK_NAME>" +
    BANK_NAME +
    "</BANK_NAME>\
    <ACC_NO>" +
    ACC_NO +
    "</ACC_NO>\
    <IBAN_NO>" +
    ACC_NO +
    "</IBAN_NO>\
    <BRANCH_NAME>" +
    BRANCH_NAME +
    "</BRANCH_NAME>\
    <BANK_CODE>" +
    BANK_CODE +
    "</BANK_CODE>\
    <BANK_CONTACTS>" +
    BANK_CONTACTS +
    "</BANK_CONTACTS>\
    <BANK_DETAILS>" +
    BRANCH_NAME +
    "</BANK_DETAILS>\
  </O_PayModeInfo>\
        </SaveROApplication_BNK>\
      </soap:Body>\
    </soap:Envelope>";

  return callFunction(xmls).then(function (data) {
    return data;
  });
}

export async function SaveROApplication_CC(
  strCustID_GID,
  strCustID_Det_GID,
  S_BeneID_App,
  I_CcyID,
  D_Rate,
  D_Rate_2,
  D_FCAmount,
  D_LCAmount,
  D_Commission,
  D_Vat_Percent,
  D_vat_Amount,
  D_Total_LC,
  S_AssociateName,
  I_SOURCE_OF_FUND_ID,
  I_PURPOSE_ID,
  S_Transaction_Type,
  S_SenderPayMode,
  imgBase64StringData_Invoice,
  CRD_Expiry,
  CRD_TYPE,
  CRD_NO,
  CRD_SecretNo,
  CRDInfoID
) {
  let CRD_HolderName = "Ishaq";

  let xmls =
    '<?xml version="1.0" encoding="utf-8"?>\
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\
     xmlns:xsd="http://www.w3.org/2001/XMLSchema"\
      xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">\
      <soap:Body>\
        <SaveROApplication_CC xmlns="http://tempuri.org/">\
          <strCustID_GID>' +
    strCustID_GID +
    "</strCustID_GID>\
          <strCustID_Det_GID>" +
    strCustID_Det_GID +
    "</strCustID_Det_GID>\
          <S_BeneID_App>" +
    S_BeneID_App +
    "</S_BeneID_App>\
          <I_CcyID>" +
    I_CcyID +
    "</I_CcyID>\
          <D_Rate>" +
    D_Rate +
    "</D_Rate>\
          <D_Rate_2>" +
    D_Rate_2 +
    "</D_Rate_2>\
          <D_FCAmount>" +
    D_FCAmount +
    "</D_FCAmount>\
          <D_LCAmount>" +
    D_LCAmount +
    "</D_LCAmount>\
          <D_Commission>" +
    D_Commission +
    "</D_Commission>\
          <D_Vat_Percent>" +
    D_Vat_Percent +
    "</D_Vat_Percent>\
          <D_vat_Amount>" +
    D_vat_Amount +
    "</D_vat_Amount>\
          <D_Total_LC>" +
    D_Total_LC +
    "</D_Total_LC>\
          <S_AssociateName>" +
    S_AssociateName +
    "</S_AssociateName>\
          <S_SOURCE_OF_FUND_ID>" +
    I_SOURCE_OF_FUND_ID +
    "</S_SOURCE_OF_FUND_ID>\
          <S_PURPOSE_ID>" +
    I_PURPOSE_ID +
    "</S_PURPOSE_ID>\
          <S_Transaction_Type>" +
    S_Transaction_Type +
    "</S_Transaction_Type>\
          <S_SenderPayMode>" +
    S_SenderPayMode +
    "</S_SenderPayMode>\
          <imgBase64StringData_Invoice>" +
    imgBase64StringData_Invoice +
    "</imgBase64StringData_Invoice>\
          <O_PayModeInfo>\
            <CRDInfoID>" +
    CRDInfoID +
    "</CRDInfoID>\
            <CRD_TYPE>" +
    CRD_TYPE +
    "</CRD_TYPE>\
            <CRD_NO>" +
    CRD_NO +
    "</CRD_NO>\
            <CRD_Expiry>" +
    CRD_Expiry +
    "</CRD_Expiry>\
            <CRD_HolderName>" +
    CRD_HolderName +
    "</CRD_HolderName>\
            <CRD_SecretNo>" +
    CRD_SecretNo +
    "</CRD_SecretNo>\
          </O_PayModeInfo>\
        </SaveROApplication_CC>\
      </soap:Body>\
    </soap:Envelope>";

  return callFunction(xmls).then(function (data) {
    return data;
  });
}

export async function getCustomerDocuments(
  agent_GUID,
  Cust_Login_Details_GUID
) {
  let xmls =
    '<?xml version="1.0" encoding="utf-8"?>\
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\
    xmlns:xsd="http://www.w3.org/2001/XMLSchema"\
     xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">\
      <soap:Body>\
        <getCustomerDocuments xmlns="http://tempuri.org/">\
          <agent_GUID>' +
    agent_GUID +
    "</agent_GUID>\
          <Cust_Login_Details_GUID>" +
    Cust_Login_Details_GUID +
    "</Cust_Login_Details_GUID>\
        </getCustomerDocuments>\
      </soap:Body>\
    </soap:Envelope>";
  return callFunction(xmls).then(function (data) {
    return data;
  });
}
export async function GetRateList() {
  let xmls =
    '<?xml version="1.0" encoding="utf-8"?>\
  <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\
   xmlns:xsd="http://www.w3.org/2001/XMLSchema"\
    xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">\
    <soap:Body>\
      <GetRateList xmlns="http://tempuri.org/" />\
    </soap:Body>\
  </soap:Envelope>';
  return callFunction(xmls).then(function (data) {
    return data;
  });
}
// export async function SaveBeneficiary(
//   body,
//   BEN_Country,
//   BEN_Country_of_Citizenship,
// ) {
//   console.log('BEN_Country', BEN_Country);
//   console.log('body.CS_CLIENT_NUMBER', body.CS_CLIENT_NUMBER);
//   let xmls = `<?xml version="1.0" encoding="utf-8"?>
//   <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
//     <soap:Body>
//       <SaveBeneficiary xmlns="http://tempuri.org/">
//         <CS_CLIENT_NUMBER>${body.CS_CLIENT_NUMBER}</CS_CLIENT_NUMBER>
//         <objLovBene>
//           <BEN_GivenName>${body.BEN_GivenName}</BEN_GivenName>
//           <BEN_Surname>${body.BEN_Surname}</BEN_Surname>
//           <BEN_OtherORinitial>${body.BEN_OtherORinitial}</BEN_OtherORinitial>
//           <BEN_Country>${BEN_Country}</BEN_Country>
//           <BEN_Street_Address>${body.BEN_Street_Address}</BEN_Street_Address>
//           <BEN_Country_of_Citizenship>${BEN_Country_of_Citizenship}</BEN_Country_of_Citizenship>
//           <BEN_IBAN>${body.BEN_IBAN}</BEN_IBAN>
//           <BEN_Bank>${body.BEN_Bank}</BEN_Bank>
//           <BEN_BankIdentifier>${body.BEN_BankIdentifier}</BEN_BankIdentifier>
//           <BEN_BankBranch>${body.BEN_BankBranch}</BEN_BankBranch>
//           <BEN_PhoneNo>${body.BEN_PhoneNo}</BEN_PhoneNo>
//           <BEN_AccType>${body.BEN_AccType}</BEN_AccType>
//           <BEN_PayMode>${body.BEN_PayMode}</BEN_PayMode>
//         </objLovBene>
//       </SaveBeneficiary>
//     </soap:Body>
//   </soap:Envelope>`;
//   console.log('SAVEBENE>>>>>>>>>>>>>>>>>', xmls);
//   return callFunction(xmls).then(function (data) {
//     console.log(data);
//     return data;
//   });
// }
// export async function SaveBeneficiary(body) {
//   console.log('body.CS_CLIENT_NUMBER', body.CS_CLIENT_NUMBER);
//   let xmls = `<?xml version="1.0" encoding="utf-8"?>
//   <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
//     <soap:Body>
//       <SaveBeneficiary xmlns="http://tempuri.org/">
//         <CS_CLIENT_NUMBER>${body.CS_CLIENT_NUMBER}</CS_CLIENT_NUMBER>
//         <objLovBene>
//           <BEN_GivenName>${body.BEN_GivenName}</BEN_GivenName>
//           <BEN_Surname>${body.BEN_Surname}</BEN_Surname>
//           <BEN_OtherORinitial>${body.BEN_OtherORinitial}</BEN_OtherORinitial>
//           <BEN_Country>${body.BEN_Country}</BEN_Country>
//           <BEN_Street_Address>${body.BEN_Street_Address}</BEN_Street_Address>
//           <BEN_Country_of_Citizenship>${body.BEN_Country_of_Citizenship}</BEN_Country_of_Citizenship>
//           <BEN_IBAN>${body.BEN_IBAN}</BEN_IBAN>
//           <BEN_Bank>${body.BEN_Bank}</BEN_Bank>
//           <BEN_BankIdentifier>${body.BEN_BankIdentifier}</BEN_BankIdentifier>
//           <BEN_BankBranch>${body.BEN_BankBranch}</BEN_BankBranch>
//           <BEN_PhoneNo>${body.BEN_PhoneNo}</BEN_PhoneNo>
//           <BEN_AccType>${body.BEN_AccType}</BEN_AccType>
//           <BEN_PayMode>${body.BEN_PayMode}</BEN_PayMode>
//         </objLovBene>
//       </SaveBeneficiary>
//     </soap:Body>
//   </soap:Envelope>`;
//   console.log('SAVEBENE>>>>>>>>>>>>>>>>>', xmls);
//   return callFunction(xmls).then(function (data) {
//     console.log(data);
//     return data;
//   });
// }

async function checkLogin(xmls) {
  const returnData = {
    success: false,
    responseBody: null,
  };

  let result = await callFunction(xmls).then(function (data) {
    return data;
  });

  if (result.success) {
    var XMLParser = require("react-xml-parser");
    var xml = new XMLParser().parseFromString(result.responseBody);
    if (xml.getElementsByTagName("MessageCode")[0].value == 2) {
      returnData.success = true;
      returnData.responseBody = "Login Successful";
    } else {
      returnData.success = false;
      returnData.responseBody = "Invalid Login / Password";
    }
    return returnData;
  } else {
    returnData.success = false;
    returnData.responseBody = result.responseBody;
    return returnData;
  }
}

async function callFunction(xmls) {
  const returnData = {
    success: false,
    responseBody: null,
  };
  return await axios
    .post(URL.API, xmls, {
      headers: { "Content-Type": "text/xml; charset=utf-8" },
    })
    .then((res) => {
      returnData.success = true;
      returnData.responseBody = res.data;
      return returnData;
    })
    .catch((err) => {
      returnData.success = false;
      returnData.responseBody = err;
      return returnData;
    });
}
export async function getAccountTypeListApi() {
  let xmls =
    '<?xml version="1.0" encoding="utf-8"?>\
  <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\
   xmlns:xsd="http://www.w3.org/2001/XMLSchema"\
    xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">\
    <soap:Body>\
    <CMB_PaymentMode xmlns="http://tempuri.org/" />\
    </soap:Body>\
  </soap:Envelope>';
  console.log("CMB_PaymentMode");
  console.log(xmls);
  return callFunction(xmls).then(function (data) {
    return data;
  });
}
