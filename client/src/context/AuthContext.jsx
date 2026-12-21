import { createContext, useState } from "react";
import * as authService from "../services/authService";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getCurrentUser());

  const register = async (details) => {
    try {
      const newUser = await authService.register(details);
      setUser(newUser);
      return "";
    } catch (error) {
      return error.message;
    }
  };

  const login = async (details) => {
    try {
      const loggedInUser = await authService.login(details);
      setUser(loggedInUser);
      return "";
    } catch (error) {
      return error.message;
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
