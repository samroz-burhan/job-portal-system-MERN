import { createSlice } from "@reduxjs/toolkit";
import { registerUser, verifyUser } from "./authThunk";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    users: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
    pendingVerificationEmail: null,
    validationError: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    //Registration pending
    builder.addCase(registerUser.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });

    //Registration successfull
    builder.addCase(registerUser.fulfilled, (state, action) => {
      state.isLoading = false;
      state.pendingVerificationEmail = action.payload.user.email;
    });

    //Registration failed
    builder.addCase(registerUser.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload?.message || "Registration failed";
      state.validationError = action.payload?.errors || [];
    });

    // Email verification pending
    builder.addCase(verifyUser.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });

    // Email verification successful
    builder.addCase(verifyUser.fulfilled, (state) => {
      state.isLoading = false;
      state.isAuthenticated = true;
      state.pendingVerificationEmail = null;
    });

    // Email verification failed
    builder.addCase(verifyUser.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload?.message || "Email verification failed";
    });
  },
});

export default authSlice.reducer;
