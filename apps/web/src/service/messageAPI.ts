import { apiClient } from "../config/axiosConfig";

export const getMessages = async () => {
  const resp = await apiClient.get("/message");
  return resp.data;
};
