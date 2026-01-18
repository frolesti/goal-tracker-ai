import axios from 'axios';

// Nota: Per a Android Emulator, utilitza 'http://10.0.2.2:8000'
// Per a dispositiu físic o iOS, utilitza la IP de la teva màquina local, ex: 'http://192.168.1.XX:8000'
const API_URL = 'http://10.0.2.2:8000'; 

export const generatePlan = async (goal, timeline, userDetails = {}) => {
  try {
    const response = await axios.post(`${API_URL}/generate-plan`, {
        goal,
        timeline,
        user_details: userDetails
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};
