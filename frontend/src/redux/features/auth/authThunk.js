import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api.js";

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await api.post("api/auth/register", userData);
      return response.data;
    } catch (error) {
      console.log(rejectWithValue(error.response?.data));
      return rejectWithValue(error.response?.data);
    }
  },
);

export const verifyUser = createAsyncThunk(
  "auth/verifyUser",
  async ({ email, otp }, { rejectWithValue }) => {
    try {
      const response = await api.post("api/auth/verify-email", { email, otp });
      return response.data;
    } catch (error) {
      console.log(rejectWithValue(error.response?.data));
      return rejectWithValue(error.response?.data);
    }
  },
);

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await api.post("api/auth/login", { email, password });
      console.log(response.data);
      return response.data;
    } catch (error) {
      console.log(error.response?.data);
      return rejectWithValue(error.response?.data);
    }
  },
);

export const getCurrentUser = createAsyncThunk(
  "auth/getCurrentUser",
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.accessToken;
      if (!token) {
        return rejectWithValue({
          message: "Access token is missing",
        });
      }
      // Send token to backend
      const response = await api.get("api/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          message: "Unable to fetch current user",
        },
      );
    }
  },
);
