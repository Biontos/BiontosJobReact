import React, { createContext, useContext, useMemo, useState } from "react";
import { clearToken, getToken, setToken } from "../api/auth";


type AuthState = {
  token: string | null;
  isAuthed: boolean;
  login: (token: string) => void;
  logout: () => void;
};

const Ctx = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [tokenState, setTokenState] = useState<string | null>(getToken());

  const value = useMemo<AuthState>(() => {
    return {
      token: tokenState,
      isAuthed: !!tokenState,
      login: (t: string) => {
        setToken(t);
        setTokenState(t);
      },
      logout: () => {
        clearToken();
        setTokenState(null);
      },
    };
  }, [tokenState]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth must be used inside AuthProvider");
  return v;
}
