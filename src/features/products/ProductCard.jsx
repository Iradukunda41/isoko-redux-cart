// import Button from "../../components/Button"
import { formatRWF } from "../../utils/currency"
// import AddToCartButton from "../cart/AddCardButton"
export default function ProductCard({ product }) {
  return (
    <article className="flex flex-col gap-2 rounded-sm border bg-emerld-50 p-3">
      <img
        src={product.thumbnail}
        alt={product.title}
        loading="lazy"
        className="aspect-square w-full rounded object-cover"
      />
      <h3 className="font-medium">{product.title}</h3>
      <p className="text-gray-700">{formatRWF(product.price)}</p>
      {/* <Button className="mt-auto w-full">Add to cart</Button> */}
    </article>
  )
}