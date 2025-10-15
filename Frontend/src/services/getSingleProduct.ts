import api from "@/lib/api";

export const getSingleProduct = async (id : string) => {
     const response = await api.get(`/courses/${id}`);
     return response.data;
};