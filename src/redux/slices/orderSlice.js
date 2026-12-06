import { createSlice } from "@reduxjs/toolkit";
import { placeOrder, fetchMyOrders } from "../thunks/orderThunks";
import { logout } from "./authSlice";

const initialState = {
  list: [],
  loading: false,
  error: null,
  placing: false,
  placeError: null,
};

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    clearOrderStatus: (state) => {
      state.placeError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => {
        state.placing = true;
        state.placeError = null;
      })
      .addCase(placeOrder.fulfilled, (state) => {
        state.placing = false;
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.placing = false;
        state.placeError = action.payload;
      })
      .addCase(fetchMyOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchMyOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Don't show the previous user's orders after logout
      .addCase(logout, () => initialState);
  },
});

export const { clearOrderStatus } = orderSlice.actions;
export default orderSlice.reducer;