import { getSingleProduct } from "@/services/getSingleProduct";
import { useQuery } from "@tanstack/react-query";

const useGetSingleCourse = (id: string) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["single-course"],
    queryFn: () => getSingleProduct(id),
  });
  return { data, isLoading, error };
};

export default useGetSingleCourse;
