import axios from "axios"

export const axiosInstance = axios.create({
    baseURL: `${import.meta.env.VITE_BACKEND_URL}/api`,
    // Send httpOnly cookies for admin auth.
    withCredentials: true
})
