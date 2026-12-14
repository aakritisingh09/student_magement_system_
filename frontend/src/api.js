import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json"
  }
});

export const getStudents = async () => {
  const response = await API.get("/students/");
  return response.data;
};

export const addStudents = async (student) => {
  const response = await API.post("/students/", student);
  return response.data;
};

export const updateStudents = async (id, student) => {
  const response = await API.put(`/students/${id}`, student);
  return response.data;
};

export const deleteStudents = async (id) => {
  const response = await API.delete(`/students/${id}`);
  return response.data;
};