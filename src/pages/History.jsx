import React, { useEffect, useState } from "react";
import { deleteResume, getResume } from "../services/allApi";
import Swal from "sweetalert2";
import { Col, Row } from "react-bootstrap";
import Preview from "../components/Preview";
import { MdDelete } from "react-icons/md";
import EditComponent from "../components/EditComponent";

const History = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadResume();
  }, []);

  const loadResume = async () => {
    let apiResponse = await getResume();

    if (apiResponse.status == 200) {
      // store data
      setData(apiResponse.data);
    } else {
      Swal.fire({
        title: "error",
        text: "Something went wrong can't load data",
        icon: "error",
      });
    }
  };

  const onDeleteClick = async (id) => {
    let apiResponse = await deleteResume(id);

    if (apiResponse.status == 200) {
      Swal.fire({
        title: "success",
        text: "Successfully Deleted",
        icon: "success",
      });
      loadResume();
    } else {
      Swal.fire({
        title: "error",
        text: "Something went wrong can't Delete data",
        icon: "error",
      });
    }
  };

  return (
    <>
      <h1 className="text-center mt-3">History Page</h1>

      {data.length > 0 ? (
        <Row>
          {data.map((eachResume, index) => (
            <Col md={4} key={index}>
              <div className="d-flex justify-content-end me-5 mb-1 gap-5">
                <MdDelete
                  onClick={() => onDeleteClick(eachResume.id)}
                  className="fs-1 text-danger fw-bold"
                />
                <EditComponent resumeData={eachResume} />
              </div>

              <Preview resumeData={eachResume} />
            </Col>
          ))}
        </Row>
      ) : (
        <h1>No History Found</h1>
      )}
    </>
  );
};

export default History;
