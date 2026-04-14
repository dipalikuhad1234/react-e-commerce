import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  code: "",
  discountPercent: 0,
  error: "",
};

const couponSlice = createSlice({
  name: "coupon",
  initialState,
  reducers: {
    applyCoupon: (state, action) => {
      state.code = action.payload.code;
      state.discountPercent = action.payload.discountPercent;
      state.error = "";
    },
    setCouponError: (state, action) => {
      state.error = action.payload;
      state.discountPercent = 0;
    },
    clearCoupon: (state) => {
      state.code = "";
      state.discountPercent = 0;
      state.error = "";
    },
  },
});

export const { applyCoupon, setCouponError, clearCoupon } = couponSlice.actions;

export default couponSlice.reducer;
