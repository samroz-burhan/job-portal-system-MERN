import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api.js";

export const registerUser = createAsyncThunk("auth/registerUser", async (userData, {rejectWithValue}) => {
    try {
        const response = await api.post("api/auth/register", userData);
        return response.data

    } catch (error) {
        return rejectWithValue(error.response?.data)
    }
})

export const verifyUser = createAsyncThunk("auth/verifyUser", async ({email, otp}, {rejectWithValue}) => {
    try {
        const response = await api.post("api/auth/verify-email", {email, otp});
        return response.data

    } catch (error) {
        return rejectWithValue(error.response?.data)
    }
})