import { useQuery } from "@tanstack/react-query";
import apiClient from "./apiClient";

const useCategory = () => {
  const { data, isError, error, isLoading } = useQuery({
    queryKey: ["category"],
    queryFn: async () => {
      const response = await apiClient.get("/products/categories");
      return response.data;
    },
  });

  return {
    data,
    isError,
    error,
    isLoading,
  };
};

export default useCategory;
