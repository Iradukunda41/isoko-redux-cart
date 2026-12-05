
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import ProductGrid from "./features/products/ProductGrid"
import CartDrawer from "./features/cart/CartDrower"
import Checkout from "./features/checkout/Checkout"
import { SearchProvider } from "./features/products/SearchContext"

export default function App() {
  return (
    <BrowserRouter>
      <SearchProvider>
        <Header />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <main className="mx-auto max-w-7xl p-6">
                  <ProductGrid />
                </main>
                <CartDrawer />
              </>
            }
          />

          <Route
            path="/checkout"
            element={<Checkout />}
          />
        </Routes>
      </SearchProvider>
    </BrowserRouter>
  )
}
