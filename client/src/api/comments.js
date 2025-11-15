import { api } from "./apiInstance";

export const getComments = async () => {
  const res = await api.get("/comments");
  return res.data;
};

export const postComment = async (data) => {
  const res = await api.post("/comments", data);
  return res.data;
};
