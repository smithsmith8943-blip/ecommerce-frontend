import { createSlice } from "@reduxjs/toolkit";
import { loginUser, registerUser } from "../thunks/authThunks";

const loadUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};

const initialState = {
  user: loadUser(),
  token: localStorage.getItem("token"),
  loading: false,
  error: null,
};

// Backend returns { _id, name, email, role, token }
const saveSession = (state, action) => {
  const { token, ...user } = action.payload;
  state.loading = false;
  state.user = user;
  state.token = token;
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
};

const pending = (state) => {
  state.loading = true;
  state.error = null;
};

const rejected = (state, action) => {
  state.loading = false;
  state.error = action.payload;
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, pending)
      .addCase(loginUser.fulfilled, saveSession)
      .addCase(loginUser.rejected, rejected)
      .addCase(registerUser.pending, pending)
      .addCase(registerUser.fulfilled, saveSession)
      .addCase(registerUser.rejected, rejected);
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;