import React from "react"
import { Navigate, Outlet } from "react-router-dom"

export default function AdminRoute() {
  const user = JSON.parse(localStorage.getItem("user"))

  // ❌ Not logged in
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // ❌ Not admin
  if (user.role !== "admin") {
    return <Navigate to="/" replace />
  }

  // ✅ Admin allowed
  return <Outlet />
}