import { BrowserRouter, Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import ProductGrid from "./features/products/ProductGrid"
import CartDrawer from "./features/cart/CartDrawer"
import Checkout from "./features/checkout/Checkout"
import { SearchProvider } from "./features/products/SearchContext"
import Hero from "./components/Hero"
// The App component serves as the main entry point of the application, setting up routing and providing context for search functionality. It includes a header, a product grid, a cart drawer, and a checkout page.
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
                <Hero />
                <main className="mx-auto max-w-7xl p-6">
                  <ProductGrid />
                </main>
                <CartDrawer />
              </>
            }
          />

          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </SearchProvider>
    </BrowserRouter>
  )
}