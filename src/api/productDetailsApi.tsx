import { useMutation } from "@tanstack/react-query";
import apiClient from "./apiClient";

const useProductDetails = () => {
  const { data, isError, error, mutate, isPending } = useMutation({
    mutationKey: ["productDetails"],
    mutationFn: async (id: number) => {
      const response = await apiClient.get(`/products/${id}`);
      return response.data;
    },
  });

  return { data, isError, error, mutate, isPending };
};

export default useProductDetails;
