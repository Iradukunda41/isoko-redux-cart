
import { configureStore } from "@reduxjs/toolkit"
import cartReducer from "../features/cart/cartSlice"
import uiReducer from "../features/UI/uiSlice"

const STORAGE_KEY = "isoko-cart"

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? undefined
  } catch {
    return undefined
  }
}

export const store = configureStore({
  reducer: { cart: cartReducer, ui: uiReducer },
  preloadedState: { cart: loadCart() },
})

store.subscribe(() => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState().cart))
})