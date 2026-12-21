import { createContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage("user", null);
  const [users, setUsers] = useLocalStorage("users", []);

  const register = ({ name, email, password }) => {
    const exists = users.find((u) => u.email === email);
    if (exists) {
      return "This email is already registered.";
    }
    setUsers([...users, { name, email, password }]);
    setUser({ name, email });
    return "";
  };

  const login = ({ email, password }) => {
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) {
      return "Invalid email or password.";
    }
    setUser({ name: found.name, email: found.email });
    return "";
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
