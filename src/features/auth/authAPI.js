import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

export const registerHandler = createAsyncThunk(
    "register-handler",
    async (payload, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.post(`/auth/register`, payload);
            return response.data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)

export const loginHandler = createAsyncThunk(
    "login-handler",
    async (payload, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.post(`/auth/login`, payload);
            return response.data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)

export const getAuthenticateUserHandler = createAsyncThunk(
    "get-authenticate-user-handler",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get(`/auth/me`);
            return response.data;
        } catch (error) {
            const status = error?.response?.status;
            const msg = error?.response?.data?.message;

            // Only silent if truly "no token provided"
            if (status === 401 && msg === "No token provided, authorization denied") {
                return rejectWithValue({ silent: true });
            }

            // Anything else = REAL error
            return rejectWithValue(error.response?.data || error);
        }
    }
)

export const logoutHandler = createAsyncThunk(
    "logout-handler",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get(`/auth/logout`);
            return response.data;
        } catch (err) {
            return rejectWithValue(err);
        }
    }
)