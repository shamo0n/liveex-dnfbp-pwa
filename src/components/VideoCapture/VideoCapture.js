import React, { useEffect, useRef } from "react";
import "../../dynamsoft.config.js";
import { CameraEnhancer, CameraView } from "dynamsoft-camera-enhancer";
import { CaptureVisionRouter } from "dynamsoft-capture-vision-router";
import { MultiFrameResultCrossFilter } from "dynamsoft-utility";
import "./VideoCapture.css";

const strErrorDistoryed = 'videoCapture component destroyed';

const VideoCapture = () => {
  const uiContainer = useRef<HTMLDivElement>(null);
  const resultsContainer = useRef<HTMLDivElement>(null);
  
  let resolveInit: (() => void) | undefined;
  const pInit = new Promise<void>(r => { resolveInit = r });
  let bDestoryed = false;
  
  let cvRouter: CaptureVisionRouter | undefined;
  let cameraEnhancer: CameraEnhancer | undefined;

  useEffect(() => {
    const initializeScanner = async () => {
      try {
        const cameraView = await CameraView.createInstance();
        if (bDestoryed) { throw Error(strErrorDistoryed); }
        cameraEnhancer = await CameraEnhancer.createInstance(cameraView);
        if (bDestoryed) { throw Error(strErrorDistoryed); }
  
        if (uiContainer.current) {
          uiContainer.current.append(cameraView.getUIElement());
        }
  
        cvRouter = await CaptureVisionRouter.createInstance();
        if (bDestoryed) { throw Error(strErrorDistoryed); }
        cvRouter.setInput(cameraEnhancer);
  
        cvRouter.addResultReceiver({ onDecodedBarcodesReceived: (result) => {
          if (!result.barcodeResultItems.length) return;
  
          if (resultsContainer.current) {
            resultsContainer.current.textContent = '';
            console.log(result);
            for (let item of result.barcodeResultItems) {
              resultsContainer.current.append(
                `${item.formatString}: ${item.text}`,
                document.createElement('br'),
                document.createElement('hr'),
              );
            }
          }
        }});
  
        const filter = new MultiFrameResultCrossFilter();
        filter.enableResultCrossVerification("barcode", true);
        filter.enableResultDeduplication("barcode", true);
        await cvRouter.addResultFilter(filter);
        if (bDestoryed) { throw Error(strErrorDistoryed); }
  
        await cameraEnhancer.open();
        if (bDestoryed) { throw Error(strErrorDistoryed); }
        await cvRouter.startCapturing("ReadSingleBarcode");
        if (bDestoryed) { throw Error(strErrorDistoryed); }
  
      } catch(ex: any) {
        if((ex as Error)?.message === strErrorDistoryed){
          console.log(strErrorDistoryed);
        } else {
          let errMsg = ex.message || ex;
          console.error(errMsg);
          alert(errMsg);
        }
      }
  
      if (resolveInit) {
        resolveInit();
      }
    };

    initializeScanner();

    return () => {
      bDestoryed = true;
      cvRouter?.dispose();
      cameraEnhancer?.dispose();
    };
  }, []);

  return (
    <div>
      <div ref={uiContainer} className="div-ui-container"></div>
      Results:<br/>
      <div ref={resultsContainer} className="div-results-container"></div>
    </div>
  );
};

export default VideoCapture;
