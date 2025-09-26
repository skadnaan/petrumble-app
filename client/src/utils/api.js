import axios from 'axios';

// Base API URL from environment variable
const BASE_URL = process.env.REACT_APP_API;

// POST request helper
export const postData = async (endpoint, data) => {
  try {
    const response = await axios.post(`${BASE_URL}/${endpoint}`, data, {
      withCredentials: true, // send cookies if needed
    });
    return response.data;
  } catch (err) {
    console.error('API error:', err);
    throw err;
  }
};

// GET request helper (optional)
export const getData = async (endpoint) => {
  try {
    const response = await axios.get(`${BASE_URL}/${endpoint}`, {
      withCredentials: true,
    });
    return response.data;
  } catch (err) {
    console.error('API error:', err);
    throw err;
  }
};
