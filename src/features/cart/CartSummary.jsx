
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import Button from "../../components/Button"
import {
  couponRemoved,
  couponSubmitted,
  selectCoupon,
  selectCouponError,
  selectDeliveryFee,
  selectDiscount,
  selectSubtotal,
  selectTotal,
} from "./cartSlice"
import { cartClosed } from "../UI/uiSlice"
import { formatRWF } from "../../utils/currency"
// The CartSummary component displays a summary of the shopping cart, including subtotal, discount, delivery fee, total, and coupon code management. It allows users to apply or remove coupons and clear the cart.
export default function CartSummary() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const subtotal = useSelector(selectSubtotal)
  const discount = useSelector(selectDiscount)
  const delivery = useSelector(selectDeliveryFee)
  const total = useSelector(selectTotal)
  const coupon = useSelector(selectCoupon)
  const couponError = useSelector(selectCouponError)

  const [code, setCode] = useState("")

  const handleCoupon = (e) => {
    e.preventDefault()

    if (!code.trim()) return

    dispatch(couponSubmitted(code))
    setCode("")
  }

  const handleCheckout = () => {
    dispatch(cartClosed())
    navigate("/checkout")
  }

  return (
    <div className="space-y-3 border-t p-4">
      {coupon ? (
        <div className="flex items-center justify-between rounded bg-emerald-50 px-3 py-2 text-sm">
          <span>
            Coupon <strong>{coupon}</strong> applied
          </span>

          <button
            onClick={() => dispatch(couponRemoved())}
            className="text-red-600 underline"
          >
            Remove
          </button>
        </div>
      ) : (
        <form onSubmit={handleCoupon} className="space-y-1">
          <div className="flex gap-2">
            <label htmlFor="coupon" className="sr-only">
              Coupon code
            </label>

            <input
              id="coupon"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Coupon code"
              className="flex-1 rounded border px-3 py-2 text-sm"
            />

            <Button type="submit" variant="secondary">
              Apply
            </Button>
          </div>

          {couponError && (
            <p role="alert" className="text-sm text-red-600">
              {couponError}
            </p>
          )}
        </form>
      )}

      <dl className="space-y-1 text-sm">
        <div className="flex justify-between">
          <dt>Subtotal</dt>
          <dd>{formatRWF(subtotal)}</dd>
        </div>

        <div className="flex justify-between">
          <dt>Discount</dt>
          <dd>− {formatRWF(discount)}</dd>
        </div>

        <div className="flex justify-between">
          <dt>Delivery</dt>
          <dd>{delivery === 0 ? "Free" : formatRWF(delivery)}</dd>
        </div>

        <div className="flex justify-between border-t pt-2 text-base font-bold">
          <dt>Total</dt>
          <dd>{formatRWF(total)}</dd>
        </div>
      </dl>

      <div className="flex gap-2">
        <Button
          variant="secondary"
          onClick={() => window.location.reload()}
        >
          Clear cart
        </Button>

        <Button
          className="flex-1"
          onClick={handleCheckout}
        >
          Checkout
        </Button>
      </div>
    </div>
  )
}
