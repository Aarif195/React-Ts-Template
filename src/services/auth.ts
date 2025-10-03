import api from "./api";

export const login = (email: string, password: string) => {
  return api.post("/auth/login", { email, password });
};

export const signup = (email: string, password: string) => {
  return api.post("/auth/signup", { email, password });
};

export const logout = () => {
  return api.post("/auth/logout");
};
