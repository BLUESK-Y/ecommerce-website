import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

export const placeOrder = createAsyncThunk("orders/place", async (orderData, { rejectWithValue }) => {
  try {
    const { data } = await axiosInstance.post("/orders", orderData);
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to place order");
  }
});

export const fetchMyOrders = createAsyncThunk("orders/myOrders", async (_, { rejectWithValue }) => {
  try {
    const { data } = await axiosInstance.get("/orders/myorders");
    return data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to fetch orders");
  }
});
