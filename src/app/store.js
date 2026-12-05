
import { configureStore } from "@reduxjs/toolkit"
import cartReducer from "../features/cart/cartSlice"
import uiReducer from "../features/UI/uiSlice"

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui: uiReducer,
  },
})
