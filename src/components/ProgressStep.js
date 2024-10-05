import React from "react";
import styled from "styled-components";
import { FaCheck } from "react-icons/fa";

const ProgressContainer = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  // overflow-x: auto;
`;

const Step = styled.div`
  flex: 1;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  border-bottom: 4px solid
    ${({ $active, $completed }) =>
      $completed
        ? "rgb(223, 78, 78)"
        : $active
        ? "rgba(223, 78, 78, 0.5)"
        : "lightgrey"};
  color: ${({ $active, $completed }) =>
    $completed
      ? "rgb(223, 78, 78)"
      : $active
      ? "rgba(223, 78, 78, 0.5)"
      : "lightgrey"};
  font-weight: ${({ $active }) => ($active ? "bold" : "normal")};
  position: relative;
  text-align: center;

  @media (max-width: 600px) {
    padding: 5px;
    // flex: none;
    width: auto;
    margin: 0px;
  }
`;

const StepNumber = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: ${({ $active, $completed }) =>
    $completed
      ? "rgb(223, 78, 78)"
      : $active
      ? "rgba(223, 78, 78, 0.5)"
      : "lightgrey"};
  color: white;
  font-size: 14px;

  @media (max-width: 600px) {
    width: 20px;
    height: 20px;
    font-size: 12px;
  }
`;

const StepLabel = styled.div`
  margin-top: 8px;
  font-size: 12px;

  @media (max-width: 600px) {
    font-size: 10px;
  }
`;

const ProgressSteps = ({ currentStep }) => {
  const steps = [
    "Personal Information",
    "Selected ID",
    "Identification",
    "Proof of Document",
  ];

  return (
    <ProgressContainer>
      {steps.map((label, index) => (
        <Step
          key={index}
          $active={index + 1 === currentStep}
          $completed={index + 1 < currentStep}
        >
          <StepNumber
            $active={index + 1 === currentStep}
            $completed={index + 1 < currentStep}
          >
            {index + 1 < currentStep ? <FaCheck size={12} /> : index + 1}
          </StepNumber>
          <StepLabel>{label}</StepLabel>
        </Step>
      ))}
    </ProgressContainer>
  );
};

export default ProgressSteps;
