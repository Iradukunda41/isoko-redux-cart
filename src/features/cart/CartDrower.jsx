import { useEffect, useRef } from "react"
import { useDispatch, useSelector } from "react-redux"
import Button from "../../components/Button"
import CartItem from "./CartItem"
import CartSummary from "./CartSummary"
import { selectCartItems } from "./cartSlice"
import { cartClosed, selectCartOpen } from "../UI/uiSlice"
// The CartDrawer component is a modal-like drawer that displays the contents of the shopping cart. It handles opening and closing the drawer, managing focus for accessibility, and rendering the list of cart items along with a summary. It also listens for the Escape key to close the drawer when it is open.
export default function CartDrawer() {
  const dispatch = useDispatch()
  const open = useSelector(selectCartOpen)
  const items = useSelector(selectCartItems)
  const closeRef = useRef(null)

  // Close on Escape (same idea as your Week 8 useKeyPress hook)
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === "Escape" && dispatch(cartClosed())
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, dispatch])

  // Move focus into the drawer when it opens
  useEffect(() => {
    if (open) closeRef.current?.focus()
  }, [open])

  if (!open) return null

  return (
    <>
      <div
        className="fixed inset-0 z-20 bg-black/40"
        onClick={() => dispatch(cartClosed())}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="fixed inset-y-0 right-0 z-30 flex w-full max-w-md flex-col bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="text-lg font-bold">Your cart</h2>
          <button
            ref={closeRef}
            onClick={() => dispatch(cartClosed())}
            aria-label="Close cart"
            className="rounded p-1 hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
            <p className="text-gray-600">Your cart is empty. Let's find something good!</p>
            <Button onClick={() => dispatch(cartClosed())}>Continue shopping</Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-4">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </ul>
            <CartSummary />
          </>
        )}
      </aside>
    </>
  )
}