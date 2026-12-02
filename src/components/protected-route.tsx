"use client";
import React from "react";
import { Redirect } from "wouter";
import { useAuth, type UserRole } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: UserRole;
}

export function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F5EF]">
        <Loader2 className="w-8 h-8 animate-spin text-[#891A1A]" />
      </div>
    );
  }

  if (!user) {
    return <Redirect to="/login" />;
  }

  if (requiredRole && user.role !== requiredRole) {
    // Redirect to home if they don't have the required role (e.g. USER trying to access ADMIN)
    return <Redirect to="/" />;
  }

  return <>{children}</>;
}

