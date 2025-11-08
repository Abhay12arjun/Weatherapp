import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";
// const API_BASE_URL = "https://glittery-alfajores-5d425a.netlify.app/";


export const getWeatherData = async (city) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/weather`, {
      params: { city },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching weather:", error.response?.data || error);
    throw error;
  }
};
