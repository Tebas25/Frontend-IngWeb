import axios from "axios";
import type { NewUser } from "../admin";

const API_BASE = `${import.meta.env.VITE_API_BASE_URL}/login`;

export const createUser = async (user: NewUser) => {
    const response = await axios.post(`${API_BASE}/create-user`, user);
    return response.data;
}