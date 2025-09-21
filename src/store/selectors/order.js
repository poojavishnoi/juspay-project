import { createSelector } from "@reduxjs/toolkit";
export const orderStore = (store) => store.order;

export const orderListSelector = createSelector(
  orderStore,
  (orderState) => orderState.orderList
);
