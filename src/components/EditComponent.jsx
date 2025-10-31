import { Button, TextField } from "@mui/material";
import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import { FaEdit } from "react-icons/fa";
import { editResume } from "../services/allApi";
import Swal from "sweetalert2";

const EditComponent = ({ resumeData }) => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [skillInput, setSkillInput] = useState("");

  const [editData, setEditData] = useState(resumeData);

  const onAddSkill = () => {
    setEditData({ ...editData, skills: [...editData.skills, skillInput] });
  };

  const handleEdit = async () => {
    let apiResponse = await editResume(editData.id, editData);

    if (apiResponse.status == 200) {
      Swal.fire({
        title: "success",
        text: "Successfully Edited",
        icon: "success",
      });
    } else {
      Swal.fire({
        title: "Error",
        text: "Something went wrong can't edit",
        icon: "error",
      });
    }
    setShow(false);
  };

  return (
    <>
      <button className="btn" onClick={handleShow}>
        <FaEdit className="fs-2 text-warning " />
      </button>

      <Modal size="lg" show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-6">
              <TextField
                value={editData.fullName}
                onChange={(e) =>
                  setEditData({ ...editData, fullName: e.target.value })
                }
                sx={{ width: "100%" }}
                id="fName"
                label="Full Name"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setEditData({ ...editData, jobTitle: e.target.value })
                }
                value={editData.jobTitle}
                sx={{ width: "100%" }}
                id="fName"
                label="jobTitle"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setEditData({ ...editData, location: e.target, value })
                }
                value={editData.location}
                sx={{ width: "100%" }}
                id="location"
                label="Location"
                variant="standard"
              />

              <TextField
                onChange={(e) =>
                  setEditData({ ...editData, email: e.target.value })
                }
                value={editData.email}
                sx={{ width: "100%" }}
                id="email"
                label="Email"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setEditData({ ...editData, phoneNumber: e.target.value })
                }
                value={editData.phoneNumber}
                sx={{ width: "100%" }}
                id="phno"
                label="Phone Number"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setEditData({ ...editData, gitHub: e.target.value })
                }
                value={editData.gitHub}
                sx={{ width: "100%" }}
                id="gitLink"
                label="GitHub Profile Link"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setEditData({ ...editData, linkedin: e.target.value })
                }
                value={editData.linkedin}
                sx={{ width: "100%" }}
                id="linkedin"
                label="Linkedin Profile Link"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setEditData({ ...editData, portfolio: e.target.value })
                }
                value={editData.portfolio}
                sx={{ width: "100%" }}
                id="portfolio"
                label="Protfolio Link"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setEditData({ ...editData, courseName: e.target.value })
                }
                value={editData.courseName}
                sx={{ width: "100%" }}
                id="course"
                label="Course Name"
                variant="standard"
              />
            </div>
            <div className="col-6">
              <TextField
                onChange={(e) =>
                  setEditData({ ...editData, collegeName: e.target.value })
                }
                value={editData.collegeName}
                sx={{ width: "100%" }}
                id="college"
                label="College Name"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setEditData({ ...editData, university: e.target.value })
                }
                value={editData.university}
                sx={{ width: "100%" }}
                id="university"
                label="University"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setEditData({ ...editData, yearOfPassout: e.target.value })
                }
                value={editData.yearOfPassout}
                sx={{ width: "100%" }}
                id="yop"
                label="Year Of Passout"
                variant="standard"
              />

              <TextField
                onChange={(e) =>
                  setEditData({ ...editData, jobOfWork: e.target.value })
                }
                value={editData.jobOfWork}
                sx={{ width: "100%" }}
                id="job"
                label="Job Or InternShip"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setEditData({ ...editData, companyName: e.target.value })
                }
                value={editData.companyName}
                sx={{ width: "100%" }}
                id="cmp"
                label="Company Name"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setEditData({ ...editData, locationOfWork: e.target.value })
                }
                value={editData.locationOfWork}
                sx={{ width: "100%" }}
                id="loc"
                label="Company Location"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setEditData({ ...editData, durationOfWork: e.target.value })
                }
                value={editData.durationOfWork}
                sx={{ width: "100%" }}
                id="duration"
                label="Duration"
                variant="standard"
              />

              <TextField
                onChange={(e) =>
                  setEditData({ ...editData, summary: e.target.value })
                }
                value={editData.summary}
                multiline
                rows={4}
                sx={{ width: "100%", marginBottom: "10px" }}
                id="prof"
                label="Write a short summary of yourself"
                variant="standard"
              />

              <div>
                {/* to diplay already added skills */}
                <h6>Skills</h6>

                <div className="d-flex gap-2 mb-2">
                  {editData.skills.map((eachSkill, index) => (
                    <Button variant="outlined" key={index}>
                      {eachSkill}
                    </Button>
                  ))}
                </div>

                <div className="d-flex">
                  <TextField
                    onChange={(e) => setSkillInput(e.target.value)}
                    sx={{ width: "50%" }}
                    id="duration"
                    label="Skill"
                    variant="standard"
                  />
                  <Button onClick={onAddSkill} variant="contained">
                    Add Skill
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleEdit}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default EditComponent;
