import axios from "axios";
import { URL } from "../stores/Helpers/UserHelper";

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

export async function getloveTypes() {
  let xmls = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <GET_LOV_DATA_TABLES xmlns="http://tmsapi.org/" />
  </soap:Body>
</soap:Envelope>`;
  // console.log("GET_LOV_DATA_TABLES", xmls);
  return callFunction(xmls).then(function (data) {
    return data;
  });
}
