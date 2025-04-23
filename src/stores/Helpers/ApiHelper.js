import { getloveTypes } from "../../utils/API";
import { convertXMLToJson } from "./UserHelper";

export async function GET_LOV_DATA_TABLES() {
  // console.log("FUNG CALLED?>??>>>>>>>>");
  const Data = {
    success: false,
    responseBody: null,
  };

  const List = [];
  try {
    const data = await getloveTypes();
    Data.success = data.success;
    Data.responseBody = data.responseBody;

    // console.log("RESP@2323", Data.responseBody);
    
    // Convert XML response to JSON
    Data.responseBody = convertXMLToJson(Data.responseBody);
    // console.log("RESP@2424", Data.responseBody);

    // Navigate to the relevant part of the JSON
    Data.responseBody = Data.responseBody["soap:Envelope"]["soap:Body"].GET_LOV_DATA_TABLESResponse.GET_LOV_DATA_TABLESResult["diffgr:diffgram"].ReturnDataSet;
    // console.log("RESP@2525", Data.responseBody);

    // Function to extract lists
    function extractAndLogLists(data) {
      const lists = Object.keys(data); // Get the keys of the response data

      lists.forEach((list) => {
        // Check if the key corresponds to an array
        if (Array.isArray(data[list])) {
          // console.log(`${list}:`, data[list]); // Log the list to the console
          List.push({ listName: list, items: data[list] }); // Accumulate the lists
        } else {
          console.warn(`${list} is not an array.`);
        }
      });
    }

    // Extract lists from response body
    extractAndLogLists(Data.responseBody);

    // console.log("Final List", List);
    return List; // Return the accumulated list
  } catch (error) {
    console.error("Error in GET_LOV_DATA_TABLES:", error);
  }
}
