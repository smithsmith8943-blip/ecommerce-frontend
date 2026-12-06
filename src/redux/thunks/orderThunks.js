import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";
import { getErrorMessage } from "../../api/getErrorMessage";

export const placeOrder = createAsyncThunk(
  "orders/place",
  async (cartItems, { rejectWithValue }) => {
    try {
      const items = cartItems.map((i) => ({
        product: i._id,
        quantity: i.qty,
      }));
      const { data } = await axiosInstance.post("/orders", { items });
      return data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const fetchMyOrders = createAsyncThunk(
  "orders/fetchMine",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/orders/my");
      return data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);