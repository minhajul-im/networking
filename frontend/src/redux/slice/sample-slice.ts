import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { SampleCartType, SampleStateType } from "@/types/sample.type";

const initialState: SampleStateType = {
  items: [],
};

const cartSlice = createSlice({
  name: "sample",
  initialState,
  reducers: {
    addToSampleFn: (
      state: SampleStateType,
      action: PayloadAction<SampleCartType>
    ) => {
      state.items.push(action.payload);
    },

    removeSampleFn: (state: SampleStateType, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (item: SampleCartType) => item.id !== action.payload
      );
    },

    setSampleFn: (
      state: SampleStateType,
      action: PayloadAction<SampleCartType[]>
    ) => {
      state.items = [...action.payload];
    },

    clearSampleFn: (state: SampleStateType) => {
      state.items = [];
    },
  },
});

export const { addToSampleFn, removeSampleFn, setSampleFn, clearSampleFn } =
  cartSlice.actions;

export default cartSlice.reducer;
