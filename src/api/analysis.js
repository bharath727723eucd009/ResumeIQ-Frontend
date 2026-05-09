import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const authHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const analyzeResume = async (file, jobTitle, jobDescription) => {
  const formData = new FormData();
  formData.append('resume', file);
  formData.append('job_title', jobTitle);
  formData.append('job_description', jobDescription);
  const response = await axios.post(`${API_BASE_URL}/analyze-resume`, formData, {
    headers: { 'Content-Type': 'multipart/form-data', ...authHeaders() },
    timeout: 30000
  });
  return response.data;
};

export const analyzeResumeDetailed = async (file) => {
  const formData = new FormData();
  formData.append('resume', file);
  const response = await axios.post(`${API_BASE_URL}/analyze-resume-detailed`, formData, {
    headers: { 'Content-Type': 'multipart/form-data', ...authHeaders() },
    timeout: 30000
  });
  return response.data;
};

export const analyzeResumePro = async (file, targetRole = null) => {
  const formData = new FormData();
  formData.append('resume', file);
  if (targetRole) formData.append('target_role', targetRole);
  const response = await axios.post(`${API_BASE_URL}/analyze-resume-pro`, formData, {
    headers: { 'Content-Type': 'multipart/form-data', ...authHeaders() },
    timeout: 30000
  });
  return response.data;
};

export const analyzeResumeIntelligent = async (file, targetRole = null) => {
  const formData = new FormData();
  formData.append('resume', file);
  if (targetRole) formData.append('target_role', targetRole);
  const response = await axios.post(`${API_BASE_URL}/analyze-resume-intelligent`, formData, {
    headers: { 'Content-Type': 'multipart/form-data', ...authHeaders() },
    timeout: 30000
  });
  return response.data;
};

export const getHistory = async () => {
  const response = await axios.get(`${API_BASE_URL}/history`, {
    headers: authHeaders(),
    timeout: 10000
  });
  return response.data;
};

export const getScoreTracker = async () => {
  const response = await axios.get(`${API_BASE_URL}/score-tracker`, {
    headers: authHeaders(),
    timeout: 10000
  });
  return response.data;
};

export const generateCoverLetter = async (file, jobTitle, companyName, jobDescription, tone = 'Professional', length = 'Medium', hiringManager = '') => {
  const formData = new FormData();
  formData.append('resume', file);
  formData.append('job_title', jobTitle);
  formData.append('company_name', companyName);
  formData.append('job_description', jobDescription);
  formData.append('tone', tone);
  formData.append('length', length);
  formData.append('hiring_manager', hiringManager);
  const response = await axios.post(`${API_BASE_URL}/cover-letter`, formData, {
    headers: { 'Content-Type': 'multipart/form-data', ...authHeaders() },
    timeout: 45000
  });
  return response.data;
};

export const generateAssessment = async (file) => {
  const formData = new FormData();
  formData.append('resume', file);
  const response = await axios.post(`${API_BASE_URL}/generate-assessment`, formData, {
    headers: { 'Content-Type': 'multipart/form-data', ...authHeaders() },
    timeout: 60000
  });
  return response.data;
};

export const submitAssessment = async (payload) => {
  const response = await axios.post(`${API_BASE_URL}/submit-assessment`, payload, {
    headers: { ...authHeaders() },
    timeout: 60000,
  });
  return response.data;
};

export const reportAssessmentViolation = async (payload) => {
  if (import.meta.env.VITE_ENABLE_VIOLATION_API !== 'true') {
    return { skipped: true };
  }
  const response = await axios.post(`${API_BASE_URL}/assessment-violation`, payload, {
    headers: authHeaders(),
    timeout: 5000,
  });
  return response.data;
};

export const downloadResumeReport = async (analysisData) => {
  const response = await axios.post(`${API_BASE_URL}/download-report`, analysisData, {
    responseType: 'blob',
    timeout: 30000
  });
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'AI_Resume_Analysis_Report.pdf');
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};
