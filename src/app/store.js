import { configureStore } from "@reduxjs/toolkit"
import cartReducer from "../features/cart/cartSlice"
import uiReducer from "../features/UI/uiSlice"
// The Redux store is configured with two slices: cart and ui. The cart slice manages the state of the shopping cart, while the ui slice manages the UI state, such as whether the cart drawer is open or closed. The store is exported for use in the application.
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui: uiReducer,
  },
})