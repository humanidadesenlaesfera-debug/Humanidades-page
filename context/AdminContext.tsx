// /context/AdminContext.tsx
"use client"
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react"

const SECRET = "admin123" // cámbiala en producción

type AdminContextShape = {
  isAdmin: boolean
  login: (pw: string) => boolean
  logout: () => void
}

const AdminContext = createContext<AdminContextShape | undefined>(undefined)

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false)
  useEffect(() => {
    const v = sessionStorage.getItem("isAdmin")
    setIsAdmin(v === "true")
  }, [])

  function login(pw: string) {
    if (pw === SECRET) {
      sessionStorage.setItem("isAdmin", "true")
      setIsAdmin(true)
      return true
    }
    return false
  }

  function logout() {
    sessionStorage.removeItem("isAdmin")
    setIsAdmin(false)
  }

  return <AdminContext.Provider value={{ isAdmin, login, logout }}>{children}</AdminContext.Provider>
}

export function useAdmin() {
  const ctx = useContext(AdminContext)
  if (!ctx) throw new Error("useAdmin must be inside AdminProvider")
  return ctx
}
