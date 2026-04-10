import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export let getStudents = createAsyncThunk(
  "placements/getStudents",
  async () => {
    let res = axios
      .get("https://placementstracker-4.onrender.com/api/students")
      .then((res) => res.data);

    return res;
  },
);

let placementsSlice = createSlice({
  name: "placements",
  initialState: {
    isLoading: false,
    err: { errMsg: "" },
    data: {
      students: [],
      colleges: [],
      companies: [],
      "job-roles": [],
    },
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getStudents.pending, (state, action) => {
        state.isLoading = true;
      })
      .addCase(getStudents.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data.students = action.payload;
      })
      .addCase(getStudents.rejected, (state, action) => {
        state.err.errMsg = "something went wrong";
      });
  },
});

export default placementsSlice.reducer;
