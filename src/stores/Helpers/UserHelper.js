import { parseFromString } from "react-xml-parser";
import xmljs from "xml-js";
var XMLParser = require("react-xml-parser");

export const colors = {
  MAIN_COLOR: "#007ad6",
  // #2395f3' //'#273A9B',
  WHITE: "white",
  TEXT_FIELD_COLOR: "#fff",
  BLACK: "black",
  PLACE_HOLDER_TEXT: "#2d2e83",
  BorderColor: "#2d2e83",
  BtnCancelColor: "#ca2629",
  btnCameraColor: "#2395f3",
  imgplacecolor: "#dde9ed",
};

// export const images = {
//   logo_cc: require('../Assets/images/cc_logo.png'),
//   logo_rx: require('../Assets/images/cc_logo.png'),
// };

export const URL = {
  API: "https://liveexshield.com/LEXAMLDigitalOnboardingAPI/DNFBPS_API.asmx",
  // API: "http://localhost:49987/LiveExShieldOnBoarding/ApiFunctions.asmx", //local
};
// export const termsAndCondition =
//   'https://amman.circuitcomputer.com/RemitexAPI/TermsnCondition.aspx';
export function convertXMLToJson(data) {
  try {
    const json = xmljs.xml2json(data, { compact: true, spaces: 2 });
    return JSON.parse(json);
  } catch (error) {
    console.error("Error converting XML to JSON:", error);
    // Handle error appropriately
    return null;
  }
}
