import { createSlice } from "@reduxjs/toolkit"
import { itemAdded } from "../cart/cartSlice"

const uiSlice = createSlice({
  name: "ui",
  initialState: { cartOpen: false },
  reducers: {
    cartOpened(state) {
      state.cartOpen = true
    },
    cartClosed(state) {
      state.cartOpen = false
    },
  },
  extraReducers: (builder) => {
    builder.addCase(itemAdded, (state) => {
      state.cartOpen = true
    })
  },
})
// The cartOpened and cartClosed actions are exported for use in components, and selectCartOpen is a selector to access the cartOpen state from the Redux store. The reducer is exported as the default export for integration into the Redux store configuration.
export const { cartOpened, cartClosed } = uiSlice.actions
export const selectCartOpen = (s) => s.ui.cartOpen
export default uiSlice.reducer