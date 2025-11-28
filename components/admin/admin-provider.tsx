// components/admin/admin-provider.tsx
"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

type AdminContextType = {
  isAdmin: boolean;
  openEditorFor: (section: string) => void;
  closeEditor: () => void;
  editorOpenFor: string | null;
  refreshContent: () => Promise<void>;
};

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      return localStorage.getItem("admin:isAdmin") === "true";
    } catch {
      return false;
    }
  });
  const [editorOpenFor, setEditorOpenFor] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem("admin:isAdmin", isAdmin ? "true" : "false");
    } catch {}
  }, [isAdmin]);

  const openEditorFor = (section: string) => setEditorOpenFor(section);
  const closeEditor = () => setEditorOpenFor(null);

  // A placeholder refresh function: real components can call it if necessary
  const refreshContent = async () => {
    // noop here, components that need refresh can refetch from API
    return Promise.resolve();
  };

  return (
    <AdminContext.Provider
      value={{
        isAdmin,
        openEditorFor,
        closeEditor,
        editorOpenFor,
        refreshContent,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdmin must be used within AdminProvider");
  }
  return ctx;
};
