import { createContext, useContext, useState } from "react";

interface AuthState {
  token: string;
  role: "proveedor" | "factor" | "pagador" | null;
  setRole: (role: AuthState["role"]) => void;
}

const AuthContext = createContext<AuthState>({
  token: "mock-token-dev",
  role: null,
  setRole: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<AuthState["role"]>(null);

  return (
    <AuthContext.Provider value={{ token: "mock-token-dev", role, setRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
