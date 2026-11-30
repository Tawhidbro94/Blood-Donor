import { createContext, useContext, useEffect, useState } from "react";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

const AuthContext = createContext(null);
const read = (key, fallback) => JSON.parse(localStorage.getItem(key)) ?? fallback;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (auth) {
      // Firebase tells us when the user logs in or out (and on page refresh)
      return onAuthStateChanged(auth, (u) => {
        setUser(u);
        setLoading(false);
      });
    }
    setUser(read("demo-user", null)); // demo mode (no Firebase keys)
    setLoading(false);
  }, []);

  // Demo mode: accounts are kept in this browser's localStorage
  function demoAuth(email, password, isNew) {
    const users = read("demo-users", {});
    if (isNew ? users[email] : users[email] !== password) throw new Error("failed");
    if (isNew) localStorage.setItem("demo-users", JSON.stringify({ ...users, [email]: password }));
    localStorage.setItem("demo-user", JSON.stringify({ email }));
    setUser({ email });
  }

  const value = {
    user,
    loading,
    signup: (email, password) => (auth ? createUserWithEmailAndPassword(auth, email, password) : demoAuth(email, password, true)),
    login: (email, password) => (auth ? signInWithEmailAndPassword(auth, email, password) : demoAuth(email, password, false)),
    logout: () => {
      if (auth) return signOut(auth);
      localStorage.removeItem("demo-user");
      setUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
