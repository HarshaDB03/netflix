import axios from "axios";
import { OMDB_BASE_URL, OMDB_API_KEY } from "./constants";

const omdbClient = axios.create({
    baseURL: OMDB_BASE_URL,
    params: {
        apikey: OMDB_API_KEY,
    },
});

omdbClient.interceptors.response.use(
    (response) => {
        if (response.data.Response === "False") {
            throw new Error(response.data.Error || "Request failed");
        }
        return response;
    },
    (error) => Promise.reject(error)
);

export default omdbClient;
