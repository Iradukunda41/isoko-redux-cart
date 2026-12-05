import { useQuery } from "@tanstack/react-query"
import { api } from "../../api/products"
// --- IGNORE ---
export const useProducts = () =>
  useQuery({
    queryKey: ["products", "groceries"],
    queryFn: async () => (await api.get("/products/category/groceries")).data.products,
    staleTime: 5 * 60_000,
  })