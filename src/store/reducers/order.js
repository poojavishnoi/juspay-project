import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import MOCK_DATA from "../../data/data.json";
const orderInitialState = {
  orderList: [],
};

// Credit Reducers
const orderSlice = createSlice({
  name: "order",
  initialState: orderInitialState,
  reducers: {
    setOrderList(state, action) {
      state.orderList = action.payload;
    },
  },
});

// Credit Actions
export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (params, { dispatch }) => {
    const response = MOCK_DATA["api/v1/orders"];
    if (response) {
      dispatch(setOrderList(response));
    }
  }
);

export const { setOrderList } = orderSlice.actions;

export default orderSlice.reducer;
