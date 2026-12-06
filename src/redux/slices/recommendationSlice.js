import { createSlice } from "@reduxjs/toolkit";
import { fetchRecommendations } from "../thunks/recommendationThunks";
import { logout } from "./authSlice";

const initialState = {
  items: [],
  basedOn: null,
  loading: false,
  error: null,
};

const recommendationSlice = createSlice({
  name: "recommendations",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecommendations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRecommendations.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.recommendations;
        state.basedOn = action.payload.basedOn;
      })
      .addCase(fetchRecommendations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(logout, () => initialState);
  },
});

export default recommendationSlice.reducer;