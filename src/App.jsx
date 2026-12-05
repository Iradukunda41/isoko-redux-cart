import Header from "./components/Header"
import ProductGrid from "./features/products/ProductGrid"
import CartDrawer from "./features/cart/CartDrawer"

export default function App() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl p-6">
        <ProductGrid />
      </main>
      <CartDrawer />
    </>
  )
}