// src/store.js
import { configureStore } from "@reduxjs/toolkit";
import predictionReducer from "./predictionReducer";

const store = configureStore({
  reducer: {
    prediction: predictionReducer,
  },
});

export default store;