import axios from 'axios';

const API_BASE_URL="http://localhost:8080/admin";

export const createAdmin = (adminData) =>{
    return axios.post(API_BASE_URL,adminData);
};

export const getAdmins = () => {
    return axios.get(API_BASE_URL);
};