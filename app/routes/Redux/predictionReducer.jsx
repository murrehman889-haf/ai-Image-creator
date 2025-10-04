// src/features/predictionSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../Axios/axios";

// 🔹 Start prediction (sends prompt + multiple image URLs + productId)
export const startPrediction = createAsyncThunk(
  "prediction/start",
  async ({ prompt, image_input, productId,shopId }, { rejectWithValue }) => {
    try {
     const response = await api.post("/generate", { prompt, image_input, productId,shopId });
      // Response should look like: { id, status }
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const predictionSlice = createSlice({
  name: "prediction",
  initialState: {
    id: null,
    status: null,
    loading: false,
    error: null,
  },
  reducers: {
    resetPrediction: (state) => {
      state.id = null;
      state.status = null;
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(startPrediction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(startPrediction.fulfilled, (state, action) => {
        state.loading = false;
        state.id = action.payload.id;
        state.status = action.payload.status;
        console.log("✅ Prediction started:", action.payload);
      })
      .addCase(startPrediction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetPrediction } = predictionSlice.actions;
export default predictionSlice.reducer;
