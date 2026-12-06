import { useDispatch } from "react-redux"
import Button from "../../components/Button"
import { itemAdded } from "./cartSlice"

export default function AddToCartButton({ product }) {
  const dispatch = useDispatch()
  const outOfStock = product.stock <= 0
  // The AddToCartButton component renders a button 
  return (
    <Button disabled={outOfStock} onClick={() => dispatch(itemAdded(product))} className="w-full">
      {outOfStock ? "Out of stock" : "Add to cart"}
    </Button>
  )
}