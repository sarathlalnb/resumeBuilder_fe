import {
  Box,
  Button,
  Container,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import { FaDownload } from "react-icons/fa6";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const Preview = ({ resumeData }) => {
  const onDownloadClick = async () => {
    // gets the paper element using dom methods
    let paperElement = document.getElementById("result");

    // creates a canvas(image) of that element, html2canvas returns a promise so handled with async await, arguments scale -2 refers to increase resolution to 2x (to increase quality)
    let paperCanvas = await html2canvas(paperElement, { scale: 2 });

    // covert that canvas into a base64 png
    let paperImageData = paperCanvas.toDataURL("image/png");

    console.log(paperImageData);

    // initialize pdf p- portrait , mm- milimetre, a4 for a4 sheet size
    let pdf = new jsPDF("p", "mm", "a4");

    let pdfWidth = pdf.internal.pageSize.getWidth();

    let pdfHeight = (paperCanvas.height * pdfWidth) / paperCanvas.width;

    pdf.addImage(paperImageData, "png", 0, 0, pdfWidth, pdfHeight);

    pdf.save("resume.pdf");
  };

  return (
    <Container>
      <button onClick={onDownloadClick} className="btn ">
        <FaDownload className="fs-2" />
      </button>
      <Paper id="result" className="w-100 p-3" elevation={7}>
        <Typography variant="h4" align="center" component={"h1"}>
          {resumeData.fullName}
        </Typography>
        <Typography variant="subtitle2" align="center" color="blue">
          {resumeData.jobTitle}
        </Typography>
        <Typography variant="subtitle2" align="center">
          {resumeData.location} | {resumeData.email} | {resumeData.phoneNumber}
        </Typography>
        <Typography variant="body2" align="center" mb={4}>
          <Link>{resumeData.gitHub}</Link> |<Link>{resumeData.linkedin}</Link> |
          <Link>{resumeData.portfolio}</Link>
        </Typography>

        <Divider>Summary</Divider>
        <Typography variant="body2">{resumeData.summary}</Typography>
        <Divider>Education</Divider>
        <Typography variant="h5" align="center">
          {resumeData.courseName}
        </Typography>
        <Typography variant="body1" align="center" mb={4}>
          {resumeData.collegeName} | {resumeData.university} |{" "}
          {resumeData.yearOfPassout}
        </Typography>
        <Divider>Professional Experience</Divider>
        <Typography variant="h5" align="center">
          {resumeData.jobOfWork}
        </Typography>
        <Typography variant="body1" align="center" mb={4}>
          {resumeData.companyName} | {resumeData.locationOfWork} |{" "}
          {resumeData.durationOfWork}
        </Typography>
        <Divider>Skills</Divider>

        <Stack direction={"row"} spacing={2}>
          {resumeData.skills.map((eachSkill, index) => (
            <Button key={index} variant="outlined">
              {eachSkill}
            </Button>
          ))}
        </Stack>
      </Paper>
    </Container>
  );
};

export default Preview;
