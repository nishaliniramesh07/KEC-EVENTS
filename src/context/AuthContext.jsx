import { createContext, useContext, useState } from "react";
import { api } from "../api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")));

  const saveUser = ({ name, email, role }) => {
    const data = { name, email, role };
    localStorage.setItem("user", JSON.stringify(data));
    setUser(data);
  };

  // Returns false if the email is already used
  const signup = async (name, email, password, role) => {
    const found = await api(`/users?email=${encodeURIComponent(email)}`);
    if (found.length > 0) return false;
    saveUser(await api("/users", "POST", { name, email, password, role }));
    return true;
  };

  // Returns false if the email or password is wrong
  const login = async (email, password, role) => {
    const [found] = await api(`/users?email=${encodeURIComponent(email)}`);
    if (!found || found.password !== password || found.role !== role) return false;
    saveUser(found);
    return true;
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
