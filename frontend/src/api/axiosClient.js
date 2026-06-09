import axios from "axios";

const axiosClient = axios.create({
  baseURL: "https://localhost:7123/api", // Cổng Port .NET API của bro
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosClient;
