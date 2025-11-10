import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8000/api/',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getFeedback = () => API.get('feedback/');
export const createFeedback = (data) => API.post('feedback/', data);
export const getComplaints = () => API.get('complaints/');
export const createComplaint = (data) => API.post('complaints/', data);

export default API;
