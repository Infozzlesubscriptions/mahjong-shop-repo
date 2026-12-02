"use client";
// @ts-nocheck
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type UserRole = "ADMIN" | "USER";

export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (token: string, userData: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for saved token and user on mount
    const savedToken = localStorage.getItem("mahjong_token");
    const savedUserStr = localStorage.getItem("mahjong_user");

    if (savedToken && savedUserStr) {
      import('@/lib/api').then(({ verifyToken }) => {
        verifyToken(savedToken)
          .then(() => {
            const savedUser = JSON.parse(savedUserStr);
            setToken(savedToken);
            setUser(savedUser);
            setIsLoading(false);
          })
          .catch((err) => {
            console.error("Token expired or invalid", err);
            localStorage.removeItem("mahjong_token");
            localStorage.removeItem("mahjong_user");
            setUser(null);
            setToken(null);
            setIsLoading(false);
          });
      });
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = (newToken: string, userData: User) => {
    setToken(newToken);
    setUser(userData);
    localStorage.setItem("mahjong_token", newToken);
    localStorage.setItem("mahjong_user", JSON.stringify(userData));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("mahjong_token");
    localStorage.removeItem("mahjong_user");
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

