import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8000",
    withCredentials: true,
    withXSRFToken: true
});

export const getCsrfCookie = () => {
    return api.get("/sanctum/csrf-cookie");
};

export default api;