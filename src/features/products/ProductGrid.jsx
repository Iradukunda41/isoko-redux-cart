
import Button from "../../components/Button"
import ProductCard from "./ProductCard"
import { useProducts } from "./useProducts"
import { useSearch } from "./SearchContext"

function SkeletonCard() {
  return (
    <div className="animate-pulse space-y-2 rounded-lg border bg-white p-3">
      <div className="aspect-square w-full rounded bg-gray-200" />
      <div className="h-4 w-3/4 rounded bg-gray-200" />
      <div className="h-4 w-1/3 rounded bg-gray-200" />
      <div className="h-9 w-full rounded bg-gray-200" />
    </div>
  )
}
// Define the grid classes for responsive layout
const gridClasses = "grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"

export default function ProductGrid() {
  const { data: products, isPending, isError, error, refetch } = useProducts()
  const { search } = useSearch()

  if (isPending) {
    return (
      <div className={gridClasses} aria-busy="true" aria-label="Loading products">
        {Array.from({ length: 8 }, (_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
        <p className="font-medium text-red-700">Could not load products</p>
        <p className="mb-4 text-sm text-red-600">{error.message}</p>
        <Button onClick={() => refetch()}>Try again</Button>
      </div>
    )
  }

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.trim().toLowerCase())
  )

  return (
    <section id="products">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">
          {search.trim() ? "Search Results" : "Our Groceries"}
        </h2>

        <p className="text-sm text-gray-500">
          {filteredProducts.length} products
        </p>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-lg border bg-white p-10 text-center">
          <p className="text-lg font-semibold text-gray-700">
            No products found
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Try searching for another product.
          </p>
        </div>
      ) : (
        <div className={gridClasses}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}
