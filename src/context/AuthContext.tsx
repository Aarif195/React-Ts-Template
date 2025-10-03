import { createContext, useContext, useEffect, useState } from "react";
import { login, signup, logout } from "../services/auth";

const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);

  // ✅ Load user from localStorage when app starts
  // useEffect(() => {
  //   const storedUser = localStorage.getItem("user");
  //   if (storedUser) {
  //     setUser(JSON.parse(storedUser));
  //   }
  // }, []);

  const loginUser = async (email: string, password: string) => {
    const res = await login(email, password);
    setUser(res.data.user);
    // localStorage.setItem("user", JSON.stringify(res.data.user));
  };

  const signupUser = async (email: string, password: string) => {
    const res = await signup(email, password);
    setUser(res.data.user);
    // localStorage.setItem("user", JSON.stringify(res.data.user));
  };

  const logoutUser = async () => {
    await logout();
    setUser(null);
    // localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, loginUser, signupUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
