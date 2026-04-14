import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  orders: [],
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    placeOrder: (state, action) => {
      const orderWithDate = {
        ...action.payload,
        id: Date.now(),
        date: new Date().toISOString(),
      };
      state.orders.push(orderWithDate);
    },
    clearOrders: (state) => {
      state.orders = [];
    },
  },
});

export const { placeOrder, clearOrders } = orderSlice.actions;
export default orderSlice.reducer;
