
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// REGISTER USER
export const registerUser = async (userData) => {
  try {
    const response = await API.post("/auth/register", userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Registration failed. Please try again.",
    };
  }
};

// LOGIN USER
export const loginUser = async (loginData) => {
  try {
    const response = await API.post("/auth/login", loginData);

    const { token, user } = response.data;

    localStorage.setItem("panimitra_token", token);
    localStorage.setItem("panimitra_user", JSON.stringify(user));

    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Login failed. Please try again.",
    };
  }
};

// LOGOUT USER
export const logoutUser = () => {
  localStorage.removeItem("panimitra_token");
  localStorage.removeItem("panimitra_user");
};

// GET TOKEN
export const getToken = () => {
  return localStorage.getItem("panimitra_token");
};

// GET CURRENT USER
export const getCurrentUser = () => {
  const user = localStorage.getItem("panimitra_user");
  return user ? JSON.parse(user) : null;
};

// GET USER PROFILE
export const getUserProfile = async () => {
  try {
    const token = getToken();

    const response = await API.get("/auth/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Unable to fetch profile.",
    };
  }
};
