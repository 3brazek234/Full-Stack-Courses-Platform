import { useMutation } from "@tanstack/react-query";
import { toast } from "./use-toast";
import { Course } from "@/types";
import { addCourse } from "@/services/addCourse";

export const useAddNewCourse = () => {
  return useMutation({
    mutationFn: (data: Course) => {
      return addCourse(data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Course added successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save course",
        variant: "destructive",
      });
    },
  });
};
