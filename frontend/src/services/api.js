
import axios from "axios";


// Axios configuration

const api = axios.create({

  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://localhost:8080/api",

  headers: {
    "Content-Type": "application/json"
  }

});


// Authorization header

const authConfig = (token) => ({

  headers: {
    Authorization: `Bearer ${token}`
  }

});


// ==============================
// AUTHENTICATION APIs
// ==============================

export const registerUser = (data) =>
  api.post("/auth/register", data);


export const loginUser = (data) =>
  api.post("/auth/login", data);


export const getProfile = (token) =>
  api.get(
    "/user/profile",
    authConfig(token)
  );


// ==============================
// RESUME ANALYSIS API
// ==============================

export const analyzeResume = (file, token) => {

  const formData = new FormData();

  formData.append("file", file);

  return api.post(
    "/resume/analyze",
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": undefined
      },
      timeout: 120000
    }
  );

};


// ==============================
// APPLICATION TRACKER APIs
// ==============================


// Create application

export const createApplication = (data, token) =>
  api.post(
    "/applications",
    data,
    authConfig(token)
  );


// Get all applications

export const getApplications = (token) =>
  api.get(
    "/applications",
    authConfig(token)
  );


// Get application by ID

export const getApplicationById = (id, token) =>
  api.get(
    `/applications/${id}`,
    authConfig(token)
  );


// Filter applications by status

export const getApplicationsByStatus = (status, token) =>
  api.get(
    `/applications/status/${encodeURIComponent(status)}`,
    authConfig(token)
  );


// Update application details

export const updateApplication = (id, data, token) =>
  api.put(
    `/applications/${id}`,
    data,
    authConfig(token)
  );


// Update application status

export const updateApplicationStatus = (id, status, token) =>
  api.patch(
    `/applications/${id}/status`,
    { status },
    authConfig(token)
  );


// Delete application

export const deleteApplication = (id, token) =>
  api.delete(
    `/applications/${id}`,
    authConfig(token)
  );


// Get application statistics

export const getApplicationStatistics = (token) =>
  api.get(
    "/applications/statistics",
    authConfig(token)
  );



// ==============================
// INTERVIEW PREPARATION APIs
// ==============================


// Get interview database statistics

export const getInterviewStatistics = (token) =>
  api.get(
    "/interview/statistics",
    authConfig(token)
  );


// Get available interview topics

export const getInterviewTopics = (token) =>
  api.get(
    "/interview/topics",
    authConfig(token)
  );


// Generate personalized interview questions

export const generateInterview = (data, token) =>
  api.post(
    "/interview/generate",
    data,
    {
      ...authConfig(token),
      timeout: 30000
    }
  );


export default api;

