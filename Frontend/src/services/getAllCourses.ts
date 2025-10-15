import api from "@/lib/api";

export const getAllCourses = async () => {
   const response = await api.get("/courses");
   return response;
};
