import React, { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import Preview from "../components/Preview";
import StepperComponent from "../components/StepperComponent";

const Form = () => {
  const [resumeData, setResumeData] = useState({
    fullName: "",
    jobTitle: "",
    location: "",
    email: "",
    phoneNumber: "",
    gitHub: "",
    linkedin: "",
    portfolio: "",
    courseName: "",
    collegeName: "",
    university: "",
    yearOfPassout: "",
    jobOfWork: "",
    companyName: "",
    locationOfWork: "",
    durationOfWork: "",
    summary: "",
    skills:[]
  });
  console.log(resumeData.skills)
  return (
    <Row className="mt-5">
      <Col lg={6} sm={12}>
        <StepperComponent setResumeData={setResumeData} resumeData={resumeData} />
      </Col>
      <Col lg={6} sm={12}>
        <Preview resumeData={resumeData} />
      </Col>
    </Row>
  );
};

export default Form;
