import { useQuery } from "@tanstack/react-query";
import { getProducts, getProductById } from "../api/api.js";

export const useHomeProducts = (limit = 8) => {
  return useQuery({
    queryKey: ["products", limit],
    queryFn: () => getProducts(limit),
  });
};

export const useProductDetail = (productId) => {
  return useQuery({
    queryKey: ["product", productId],
    queryFn: () => getProductById(productId),
    enabled: !!productId,
  });
};