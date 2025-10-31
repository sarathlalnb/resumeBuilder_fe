import React, { useState } from "react";
import Box from "@mui/material/Box"; //div
import Stepper from "@mui/material/Stepper"; //stepper
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Container, TextField } from "@mui/material";
import { addResume } from "../services/allApi";
import Swal from "sweetalert2";

const StepperComponent = ({ setResumeData, resumeData }) => {
  const [skillInput, setSkillInput] = useState("");

  const [skillArray, setSkillArray] = useState([]);

  console.log(skillArray);
  const [skills, setSkills] = useState([
    "React",
    "Node",
    "Express",
    "Angular",
    "MongoDB",
  ]);

  // array to store all the steps in the stepper , this is used to show the steps in the top of the component
  const steps = [
    "Basic Information",
    "Contact Details",
    "Education details",
    "Work Experience",
    "Skills & Certifications",
    "Review & Submit",
  ];

  //   state to handle the current step
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const createResume = async () => {
    try {
      if (
        resumeData.fullName == "" ||
        resumeData.jobTitle == "" ||
        resumeData.location == "" ||
        resumeData.email == "" ||
        resumeData.phoneNumber == "" ||
        resumeData.gitHub == "" ||
        resumeData.linkedin == "" ||
        resumeData.portfolio == "" ||
        resumeData.courseName == "" ||
        resumeData.collegeName == "" ||
        resumeData.university == "" ||
        resumeData.yearOfPassout == "" ||
        resumeData.jobOfWork == "" ||
        resumeData.companyName == "" ||
        resumeData.locationOfWork == "" ||
        resumeData.durationOfWork == "" ||
        resumeData.summary == "" ||
        resumeData.skills == []
      ) {
        Swal.fire({
          title: "Erorr",
          text: "Please Fill The Form",
          icon: "error",
        });
      } else {
        // proceed to api call

        let apiResponse = await addResume(resumeData);
        if (apiResponse.status == 201) {
          Swal.fire({
            title: "Saved",
            text: "Successfully Saved",
            icon: "success",
          });
        } else {
          Swal.fire({
            title: "Erorr",
            text: "Erorr Occured",
            icon: "error",
          });
        }
      }
    } catch (error) {
      Swal.fire({
        title: "Erorr",
        text: "Eroor Occurred",
        icon: "error",
      });
      console.log(error);
    }
  };

  const pushSkills = (skill) => {
    if (resumeData.skills.includes(skill)) {
      alert("Skill Already Added");
    } else {
      // setSkillArray([...skillArray, skill]);
      setResumeData({ ...resumeData, skills: [...resumeData.skills, skill] });
    }
  };

  const renderForm = (currentStep) => {
    switch (currentStep) {
      // if currentstep == 0
      case 0:
        return (
          <div>
            <Typography variant="h4"> Personal Details</Typography>

            <Box>
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, fullName: e.target.value })
                }
                sx={{ width: "100%" }}
                id="fName"
                label="Full Name"
                variant="standard"
                value={resumeData.fullName}
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, jobTitle: e.target.value })
                }
                sx={{ width: "100%" }}
                id="jobTitle"
                label="Job Title"
                variant="standard"
                value={resumeData.jobTitle}
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, location: e.target.value })
                }
                sx={{ width: "100%" }}
                id="location"
                label="Location"
                variant="standard"
                value={resumeData.location}
              />
            </Box>
          </div>
        );

      // if currentstep == 1
      case 1:
        return (
          <div>
            <Typography variant="h4">Contact Details</Typography>
            <Box>
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, email: e.target.value })
                }
                sx={{ width: "100%" }}
                id="email"
                label="Email"
                variant="standard"
                value={resumeData.email}
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, phoneNumber: e.target.value })
                }
                sx={{ width: "100%" }}
                id="phno"
                label="Phone Number"
                variant="standard"
                value={resumeData.phoneNumber}
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, gitHub: e.target.value })
                }
                sx={{ width: "100%" }}
                id="gitLink"
                label="GitHub Profile Link"
                variant="standard"
                value={resumeData.gitHub}
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, linkedin: e.target.value })
                }
                sx={{ width: "100%" }}
                id="linkedin"
                label="Linkedin Profile Link"
                variant="standard"
                value={resumeData.linkedin}
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, portfolio: e.target.value })
                }
                sx={{ width: "100%" }}
                id="portfolio"
                label="Protfolio Link"
                variant="standard"
                value={resumeData.portfolio}
              />
            </Box>
          </div>
        );
      case 2:
        return (
          <div>
            <Typography variant="h4">Education Details</Typography>
            <Box>
                <TextField
                  onChange={(e) =>
                    setResumeData({ ...resumeData, courseName: e.target.value })
                  }
                  sx={{ width: "100%" }}
                  id="course"
                  label="Course Name"
                  variant="standard"
                  value={resumeData.courseName}
                />
                <TextField
                  onChange={(e) =>
                    setResumeData({ ...resumeData, collegeName: e.target.value })
                  }
                  sx={{ width: "100%" }}
                  id="college"
                  label="College Name"
                  variant="standard"
                  value={resumeData.collegeName}
                />
                <TextField
                  onChange={(e) =>
                    setResumeData({ ...resumeData, university: e.target.value })
                  }
                  sx={{ width: "100%" }}
                  id="university"
                  label="University"
                  variant="standard"
                  value={resumeData.university}
                />
                <TextField
                  onChange={(e) =>
                    setResumeData({
                      ...resumeData,
                      yearOfPassout: e.target.value,
                    })
                  }
                  sx={{ width: "100%" }}
                  id="yop"
                  label="Year Of Passout"
                  variant="standard"
                  value={resumeData.yearOfPassout}
                />
            </Box>
          </div>
        );
      case 3:
        return (
          <div>
            <Typography variant="h4">Work Details</Typography>
            <Box>
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, jobOfWork: e.target.value })
                }
                sx={{ width: "100%" }}
                id="job"
                label="Job Or InternShip"
                variant="standard"
                value={resumeData.jobOfWork}
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, companyName: e.target.value })
                }
                sx={{ width: "100%" }}
                id="cmp"
                label="Company Name"
                variant="standard"
                value={resumeData.companyName}
              />
              <TextField
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    locationOfWork: e.target.value,
                  })
                }
                sx={{ width: "100%" }}
                id="loc"
                label="Location"
                variant="standard"
                value={resumeData.locationOfWork}
              />
              <TextField
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    durationOfWork: e.target.value,
                  })
                }
                sx={{ width: "100%" }}
                id="duration"
                label="Duration"
                variant="standard"
                value={resumeData.durationOfWork}
              />
            </Box>
          </div>
        );
      case 4:
        return (
          <div>
            <Typography variant="h4">Skills</Typography>
            <TextField
              onChange={(e) => setSkillInput(e.target.value)}
              sx={{ width: "100%", marginBottom: "10px" }}
              id="skills"
              label="Add Skills"
              variant="standard"
            />

            <Button onClick={() => pushSkills(skillInput)} variant="contained">
              Add
            </Button>

            <Typography variant="h5">Suggestions:</Typography>

            <Box>
              {skills.map((eachSkill, index) => (
                <Button
                  onClick={() => pushSkills(eachSkill)}
                  sx={{ marginRight: "5px" }}
                  key={index}
                  variant="outlined"
                >
                  {" "}
                  {eachSkill}{" "}
                </Button>
              ))}
            </Box>
          </div>
        );
      case 5:
        return (
          <div>
            <Typography variant="h5">Professional Summary</Typography>
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, summary: e.target.value })
              }
              multiline
              rows={4}
              sx={{ width: "100%", marginBottom: "10px" }}
              id="prof"
              label="Write a short summary of yourself"
              defaultValue="I'm a passionate full-stack developer with hands-on experience in React,Node ..."
              variant="standard"
              value={resumeData.summary}
            />
          </div>
        );
      default:
        break;
    }
  };

  return (
    // div style :- width -100%
    <Container maxWidth="md">
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};

          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Box sx={{ flex: "1 1 auto" }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>

          {renderForm(activeStep)}

          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: "1 1 auto" }} />

            {activeStep === steps.length - 1 ? (
              <Button onClick={createResume}>Finish</Button>
            ) : (
              <Button onClick={handleNext}> NEXT </Button>
            )}
          </Box>
        </React.Fragment>
      )}
    </Container>
  );
};

export default StepperComponent;
