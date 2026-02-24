import { createSlice } from "@reduxjs/toolkit";

const Reduxstate = createSlice({
  name: "Noverschool",
  initialState: {
    item: [],
  },
  reducers: {
    setSchoolSet: (state, action) => {
      state.item = action.payload;
    },
  },
});

export const { setSchoolSet } = Reduxstate.actions;
export default Reduxstate.reducer;
