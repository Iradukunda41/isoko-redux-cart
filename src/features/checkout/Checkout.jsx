
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import Button from "../../components/Button"
import {
  cartCleared,
  quantityChanged,
  selectCartItems,
  selectSubtotal,
  selectDiscount,
  selectDeliveryFee,
  selectTotal,
} from "../cart/cartSlice"
import { formatRWF } from "../../utils/currency"
// The Checkout component manages the checkout process, allowing users to enter their personal information and review their order summary. It handles form submission, displays order confirmation, and provides navigation back to the main shopping page.
export default function Checkout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const items = useSelector(selectCartItems)
  const subtotal = useSelector(selectSubtotal)
  const discount = useSelector(selectDiscount)
  const delivery = useSelector(selectDeliveryFee)
  const total = useSelector(selectTotal)

  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [confirmed, setConfirmed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (items.length === 0) return

    setConfirmed(true)
    dispatch(cartCleared())
  }

  if (confirmed) {
    return (
      <main className="mx-auto max-w-2xl p-6 text-center">
        <h1 className="mb-3 text-2xl font-bold text-emerald-700">
          Order Confirmed!
        </h1>

        <p className="mb-6">
          Thank you, {fullName}. Your order has been received.
        </p>

        <Button onClick={() => navigate("/")}>
          Continue Shopping
        </Button>
      </main>
    )
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-2xl p-6 text-center">
        <h1 className="mb-3 text-2xl font-bold">
          Your cart is empty
        </h1>

        <Button onClick={() => navigate("/")}>
          Continue Shopping
        </Button>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Checkout</h1>

      <div className="grid gap-8 md:grid-cols-2">

        {/* Customer Information */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-xl font-semibold">
            Customer Information
          </h2>

          <input
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded border p-3"
          />

          <input
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone number"
            className="w-full rounded border p-3"
          />

          <textarea
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Delivery address"
            className="w-full rounded border p-3"
            rows={4}
          />

          <Button block type="submit">
            Place Order
          </Button>
        </form>

        {/* Order Summary */}
        <section className="space-y-4 rounded-lg border p-5">
          <h2 className="text-xl font-semibold">
            Order Summary
          </h2>

          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 border-b py-3"
            >
              <div className="min-w-0">
                <p className="font-medium">{item.title}</p>

                <p className="text-sm text-gray-500">
                  {formatRWF(item.price)} each
                </p>

                <p className="font-semibold">
                  {formatRWF(item.price * item.qty)}
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex shrink-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    dispatch(
                      quantityChanged({
                        id: item.id,
                        qty: item.qty - 1,
                      })
                    )
                  }
                  className="h-8 w-8 rounded border hover:bg-gray-100"
                  aria-label={`Decrease ${item.title} quantity`}
                >
                  −
                </button>

                <span className="font-semibold">
                  {item.qty}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    dispatch(
                      quantityChanged({
                        id: item.id,
                        qty: item.qty + 1,
                      })
                    )
                  }
                  disabled={item.qty >= item.stock}
                  className="h-8 w-8 rounded border hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label={`Increase ${item.title} quantity`}
                >
                  +
                </button>
              </div>
            </div>
          ))}

          <hr />

          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatRWF(subtotal)}</span>
          </div>

          <div className="flex justify-between">
            <span>Discount</span>
            <span>{formatRWF(discount)}</span>
          </div>

          <div className="flex justify-between">
            <span>Delivery</span>
            <span>
              {delivery === 0 ? "Free" : formatRWF(delivery)}
            </span>
          </div>

          <hr />

          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>{formatRWF(total)}</span>
          </div>
        </section>
      </div>
    </main>
  )
}
