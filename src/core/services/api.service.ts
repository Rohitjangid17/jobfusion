import axios from "axios";
import { BASE_URL } from "../../shared/constant";

const apiService = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 30000,
});

export default apiService;
