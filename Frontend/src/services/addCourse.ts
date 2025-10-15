import api from "@/lib/api";

export const addCourse = async (course: any) => {
  const res = await api.post("/courses", course);
  return res.data;
};
