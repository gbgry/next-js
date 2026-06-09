import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 3000,
  timeoutErrorMessage: "Server timed out...",
  responseType: "json",
  headers: {
    "Content-Type": "application/json",
  },
});

// interceptor

axiosInstance.interceptors.response.use((response)=>response.data)

export default axiosInstance;
