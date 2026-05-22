import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  count: 0
};

const CounterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.count += 1;   // ✔️ Redux Toolkit allows mutation
    }
  }
});

export const { increment } = CounterSlice.actions;
export default CounterSlice.reducer;
