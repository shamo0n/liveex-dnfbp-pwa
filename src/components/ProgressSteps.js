// import React, { useState } from 'react';
// import styled from 'styled-components';

// const MainContainer = styled.div`
//   width: 100%;
//   max-width: 600px;
//   margin: 0 auto;
//   padding: 0 16px;
// `;

// const StepContainer = styled.div`
//   display: flex;
//   justify-content: space-between;
//   margin-top: 70px;
//   position: relative;
//   width: calc(100% - 40px); /* Adjusted width to fit within step circles */
//   margin-left: 20px;
//   :before {
//     content: '';
//     position: absolute;
//     background: #e0e0e0; /* Light gray as the background color */
//     height: 4px;
//     width: 100%;
//     top: 50%;
//     transform: translateY(-50%);
//     left: 0;
//   }
//   :after {
//     content: '';
//     position: absolute;
//     background: #3f51b5; /* Dark blue for the completed steps */
//     height: 4px;
//     width: ${({ width }) => width};
//     top: 50%;
//     transition: 0.4s ease;
//     transform: translateY(-50%);
//     left: 0;
//   }
// `;

// const StepWrapper = styled.div`
//   position: relative;
//   z-index: 1;
// `;

// const StepStyle = styled.div`
//   width: 40px;
//   height: 40px;
//   border-radius: 50%;
//   background-color: ${({ step }) =>
//     step === 'completed' ? '#3f51b5' : '#ffffff'}; /* Dark blue for completed steps, white for incomplete steps */
//   border: 3px solid #3f51b5; /* Dark blue border */
//   transition: 0.4s ease;
//   display: flex;
//   justify-content: center;
//   align-items: center;
// `;

// const StepCount = styled.span`
//   font-size: 19px;
//   color: ${({ step }) => (step === 'completed' ? '#ffffff' : '#3f51b5')}; /* White for completed steps, dark blue for incomplete steps */
//   @media (max-width: 600px) {
//     font-size: 16px;
//   }
// `;

// const StepsLabelContainer = styled.div`
//   position: absolute;
//   top: 66px;
//   left: 50%;
//   transform: translate(-50%, -50%);
// `;

// const StepLabel = styled.span`
//   font-size: 19px;
//   color: #3f51b5; /* Dark blue for step labels */
//   @media (max-width: 600px) {
//     font-size: 16px;
//   }
// `;

// const ButtonsContainer = styled.div`
//   display: flex;
//   justify-content: space-between;
//   margin: 0 -15px;
//   margin-top: 100px;
// `;

// const ButtonStyle = styled.button`
//   border-radius: 4px;
//   border: 0;
//   background: #3f51b5; /* Dark blue for buttons */
//   color: #ffffff;
//   cursor: pointer;
//   padding: 8px;
//   width: 90px;
//   :active {
//     transform: scale(0.98);
//   }
//   :disabled {
//     background: #e0e0e0; /* Light gray for disabled buttons */
//     color: #000000;
//     cursor: not-allowed;
//   }
// `;

// const CheckMark = styled.div`
//   font-size: 26px;
//   font-weight: 600;
//   color: #ffffff; /* White for checkmark */
//   -ms-transform: scaleX(-1) rotate(-46deg); /* IE 9 */
//   -webkit-transform: scaleX(-1) rotate(-46deg); /* Chrome, Safari, Opera */
//   transform: scaleX(-1) rotate(-46deg);
// `;

// const steps = [
//   {
//     label: 'Address',
//     step: 1,
//   },
//   {
//     label: 'Shipping',
//     step: 2,
//   },
//   {
//     label: 'Payment',
//     step: 3,
//   },
//   {
//     label: 'Summary',
//     step: 4,
//   },
// ];

// const ProgressSteps = () => {
//   const [activeStep, setActiveStep] = useState(1);

//   const nextStep = () => {
//     setActiveStep(activeStep + 1);
//   };

//   const prevStep = () => {
//     setActiveStep(activeStep - 1);
//   };

//   const totalSteps = steps.length;

//   const width = `${(100 / totalSteps) * (activeStep - 1)}%`;

//   return (
//     <MainContainer>
//       <StepContainer width={width}>
//         {steps.map(({ step, label }) => (
//           <StepWrapper key={step}>
//             <StepStyle step={activeStep >= step ? 'completed' : 'incomplete'}>
//               {activeStep > step ? (
//                 <CheckMark>L</CheckMark>
//               ) : (
//                 <StepCount step={activeStep >= step ? 'completed' : 'incomplete'}>
//                   {step}
//                 </StepCount>
//               )}
//             </StepStyle>
//             <StepsLabelContainer>
//               <StepLabel key={step}>{label}</StepLabel>
//             </StepsLabelContainer>
//           </StepWrapper>
//         ))}
//       </StepContainer>
//       <ButtonsContainer>
//         <ButtonStyle onClick={prevStep} disabled={activeStep === 1}>
//           Previous
//         </ButtonStyle>
//         <ButtonStyle onClick={nextStep} disabled={activeStep === totalSteps}>
//           Next
//         </ButtonStyle>
//       </ButtonsContainer>
//     </MainContainer>
//   );
// };

// export default ProgressSteps;
