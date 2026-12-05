
import { Link } from "react-router-dom"
import { useSelector } from "react-redux"
import { selectCartCount } from "../features/cart/cartSlice"
import CartBadge from "../features/cart/CartBadge"
import { useSearch } from "../features/products/SearchContext"

export default function Header() {
  const { search, setSearch } = useSearch()
  const cartCount = useSelector(selectCartCount)

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="bg-emerald-800 px-4 py-2 text-center text-sm text-white">
        Fresh Choices, Better Living — Shop Smart with Isoko.
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-700 text-2xl text-white">
            🛒
          </div>

          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-emerald-800">
              Isoko
            </h1>
            <p className="text-xs text-gray-500">
              Freshness delivered
            </p>
          </div>
        </Link>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="hidden max-w-xl flex-1 md:flex"
        >
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for groceries..."
            className="w-full rounded-l-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
          />

          <button
            type="submit"
            className="rounded-r-lg bg-emerald-700 px-6 font-semibold text-white transition hover:bg-emerald-800"
          >
            Search
          </button>
        </form>

        <div className="flex items-center gap-2">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-gray-800">
              My Cart
            </p>
            <p className="text-xs text-gray-500">
              {cartCount} items
            </p>
          </div>

          <CartBadge />
        </div>
      </div>

      <nav className="border-t border-gray-100">
        <div className="mx-auto flex max-w-7xl items-center gap-8 overflow-x-auto px-4 py-3 text-sm font-medium md:px-6">
          <Link to="/" className="whitespace-nowrap text-emerald-700 hover:text-emerald-900">
            Home
          </Link>

          <Link to="/#products" className="whitespace-nowrap text-gray-600 hover:text-emerald-700">
            All Products
          </Link>

          <Link to="/#products" className="whitespace-nowrap text-gray-600 hover:text-emerald-700">
            Groceries
          </Link>
        </div>
      </nav>
    </header>
  )
}
