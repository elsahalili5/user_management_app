import { apiClient } from "./axios.client";

export const userServices = {
  fetchUsers: async () => {
    const response = await apiClient.get("/users");
    return response.data;
  },

  fetchUserById: async (id: number | string) => {
    const response = await apiClient.get(`/users/${id}`);
    return response.data;
  },
};
