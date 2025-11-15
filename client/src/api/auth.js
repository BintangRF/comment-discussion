import { api } from "./apiInstance";

export const signin = async (credentials) => {
  const res = await api.post("/auth/signin", credentials);
  return res.data;
};

export const signup = async (data) => {
  const res = await api.post("/auth/signup", data);
  return res.data;
};

export const signout = async () => {
  const res = await api.post("/auth/signout");
  return res.data;
};

export const me = async () => {
  const res = await api.get("/auth/me");
  return res.data.user;
};
