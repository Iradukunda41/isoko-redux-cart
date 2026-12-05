import ProductGrid from "./features/products/ProductGrid"
//
export default function App() {
  return (
    // The main container for the application, with a minimum height of the screen and a light gray background
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white px-4 py-3">
        <h1 className="text-xl font-bold text-emerald-700">Isoko</h1>
      </header>
      <main className="mx-auto max-w-6xl p-4">
        <ProductGrid />
      </main>
    </div>
  )
}