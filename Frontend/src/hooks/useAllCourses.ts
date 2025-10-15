import { useQuery } from "@tanstack/react-query";
import { getAllCourses } from "../services/getAllCourses";

const useAllCourses = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["all-courses"],
    queryFn: getAllCourses,
  });
  return { data, isLoading, error };
};

export default useAllCourses;
