// src/redux/departamentosSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = import.meta.env.VITE_API_BASE_URL;

export const fetchDepartamentosInfo = createAsyncThunk(
  "departamentos/fetchInfo",
  async () => {
    const res = await axios.get(`${API}/dashboard/departamentos-info/`);
    return res.data;
  }
);

const departamentosSlice = createSlice({
  name: "departamentos",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDepartamentosInfo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDepartamentosInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchDepartamentosInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default departamentosSlice.reducer;
