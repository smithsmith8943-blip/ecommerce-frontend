import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";
import { getErrorMessage } from "../../api/getErrorMessage";

export const fetchRecommendations = createAsyncThunk(
  "recommendations/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/analytics/recommendations");
      return data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);