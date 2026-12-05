import CartBadge from "../features/cart/CartBadge"

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-gray-300 bg-white px-6 py-3">
      <h1 className="text-xl font-bold text-green-700">Isoko</h1>
      <CartBadge />
    </header>
  )
}