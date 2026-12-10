import type { Product } from "@/types/product";
import { useQuery } from "@tanstack/react-query";
import apiClient from "./apiClient";

const useProducts = () => {
  const { data, isError, error, isLoading } = useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await apiClient.get<{ products: Product[] }>(
        "/products",
      );
      return response.data.products;
    },
  });

  return {
    data,
    isError,
    error,
    isLoading,
  };
};

export default useProducts;
