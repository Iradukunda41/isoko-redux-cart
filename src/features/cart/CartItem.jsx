import { useDispatch } from "react-redux"
import { quantityChanged, itemRemoved } from "./cartSlice"
import { formatRWF } from "../../utils/currency"
// The CartItem component represents an individual item in the shopping cart. It displays the item's thumbnail, title, price, and quantity controls. Users can increase or decrease the quantity of the item, and remove the item from the cart. The component uses Redux actions to update the cart state accordingly.
export default function CartItem({ item }) {
  const dispatch = useDispatch()

  return (
    <li className="flex gap-3 border-b py-3">
      <img src={item.thumbnail} alt="" className="h-16 w-16 rounded object-cover" />
      <div className="flex-1">
        <p className="font-medium">{item.title}</p>
        <p className="text-sm text-gray-600">{formatRWF(item.price)}</p>

        <div className="mt-2 flex items-center gap-2">
          <button
            aria-label={`Decrease quantity of ${item.title}`}
            onClick={() => dispatch(quantityChanged({ id: item.id, qty: item.qty - 1 }))}
            className="h-8 w-8 rounded border hover:bg-gray-100"
          >
            −
          </button>
          <span aria-live="polite" className="w-6 text-center">{item.qty}</span>
          <button
            aria-label={`Increase quantity of ${item.title}`}
            disabled={item.qty >= item.stock}
            onClick={() => dispatch(quantityChanged({ id: item.id, qty: item.qty + 1 }))}
            className="h-8 w-8 rounded border hover:bg-gray-100 disabled:opacity-40"
          >
            +
          </button>
        </div>
      </div>

      <button
        aria-label={`Remove ${item.title}`}
        onClick={() => dispatch(itemRemoved(item.id))}
        className="self-start rounded p-1 text-gray-500 hover:text-red-600"
      >
        ✕
      </button>
    </li>
  )
}