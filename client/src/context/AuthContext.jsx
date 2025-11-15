import { createContext, useState, useContext, useEffect } from "react";
import { signin, signup, signout, me } from "../api/auth";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = async (credentials) => {
    const data = await signin(credentials);
    setUser({ username: data.username, avatar: data.avatar });
  };

  const register = async (data) => {
    await signup(data);
  };

  const logout = async () => {
    await signout();
    setUser(null);
  };

  useEffect(() => {
    const loadUser = async () => {
      const currentUser = await me();
      if (currentUser) setUser(currentUser);
    };
    loadUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
