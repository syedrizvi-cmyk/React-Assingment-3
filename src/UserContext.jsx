import { createContext, useState } from "react";
export const UserContext = createContext();
export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  function login(name, email) {
    setUser({ name, email });
  }
  function logout() {
    setUser(null);
  }
  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}
