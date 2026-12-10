import type { Product } from "@/types/product";
import { useQuery } from "@tanstack/react-query";
import apiClient from "./apiClient";

const useProductDetails = (id?: string) => {
  return useQuery<Product>({
    queryKey: ["productDetails", id],
    enabled: Boolean(id),
    queryFn: async () => {
      const response = await apiClient.get<Product>(`/products/${id}`);
      return response.data;
    },
  });
};

export default useProductDetails;
