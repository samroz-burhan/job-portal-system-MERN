
import { createSlice } from "@reduxjs/toolkit";
import { loginUser, registerUser, verifyUser } from "./authThunk";

const authSlice = createSlice({
  name: "auth",

  initialState: {
    users: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
    pendingVerificationEmail: null,
    validationError: [],
    accessToken: null,
  },

  reducers: {},

  extraReducers: (builder) => {

    // REGISTER
    builder
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.pendingVerificationEmail = action.payload.user.email;
      })

      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || "Registration failed";
        state.validationError = action.payload?.errors || [];
      });

    // EMAIL VERIFICATION
    builder
      .addCase(verifyUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(verifyUser.fulfilled, (state) => {
        state.isLoading = false;
        state.pendingVerificationEmail = null;
      })

      .addCase(verifyUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || "Email verification failed";
      });

    // LOGIN
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.users = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.isAuthenticated = true;
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || "Login failed";
      });
  },
});

export default authSlice.reducer;
