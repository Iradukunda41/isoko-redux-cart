import { useDispatch, useSelector } from "react-redux"
import { selectCartCount } from "./cartSlice"
import { cartOpened } from "../UI/uiSlice"
// The CartBadge component displays a shopping cart 
export default function CartBadge() {
  const count = useSelector(selectCartCount)
  const dispatch = useDispatch()

  return (
    <button
      onClick={() => dispatch(cartOpened())}
      aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
      className="relative rounded-md p-2 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-emerald-600"
    >
      <span aria-hidden="true" className="text-xl">🛒</span>
      {count > 0 && (
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 min-w-5 rounded-full bg-emerald-600 px-1 text-center text-xs font-bold text-white"
        >
          {count}
        </span>
      )}
    </button>
  )
}