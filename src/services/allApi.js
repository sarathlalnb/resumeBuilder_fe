import { common } from "@mui/material/colors";
import { BaseUrl } from "./BaserUrl";
import commonApi from "./commonApi";

export const addResume = async (reqBody) => {
  return await commonApi("post", `${BaseUrl}/resumeDatas`, reqBody);
};

export const getResume = async () => {
  return await commonApi("get", `${BaseUrl}/resumeDatas`, "");
};

export const deleteResume = async (id) => {
  return await commonApi("delete", `${BaseUrl}/resumeDatas/${id}`, {});
};

export const editResume = async (id, reqBody) => {
  return await commonApi("put", `${BaseUrl}/resumeDatas/${id}`, reqBody);
};
