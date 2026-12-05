
import { useDispatch } from "react-redux"
import Button from "../../components/Button"
import { itemAdded } from "../cart/cartSlice"
import { formatRWF } from "../../utils/currency"

export default function ProductCard({ product }) {
  const dispatch = useDispatch()

  const handleAddToCart = () => {
    dispatch(
      itemAdded({
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        stock: product.stock,
      })
    )
  }

  return (
    <article className="flex flex-col gap-2 rounded-lg border bg-white p-3">
      <img
        src={product.thumbnail}
        alt={product.title}
        loading="lazy"
        className="aspect-square w-full rounded object-cover"
      />

      <h3 className="font-medium">{product.title}</h3>

      <p className="text-gray-700">
        {formatRWF(product.price)}
      </p>

      <Button
        className="mt-auto w-full"
        onClick={handleAddToCart}
      >
        Add to Cart
      </Button>
    </article>
  )
}
