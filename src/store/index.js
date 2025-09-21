import { configureStore } from "@reduxjs/toolkit";
import orderReducer from "../store/reducers/order";
const store = configureStore({
  reducer: {
    order: orderReducer,
  },
});

export default store;
