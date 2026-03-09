import React, { useState } from "react"
import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"
import AHeader from "./AHeader"

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="h-screen flex bg-gray-100 overflow-hidden">
      
      {/* Sidebar */}
      <Sidebar collapsed={collapsed} />

      {/* Main Section */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Header */}
        <AHeader collapsed={collapsed} setCollapsed={setCollapsed} />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8">
          <div className="bg-white rounded-2xl shadow-sm p-6 min-h-full">
            <Outlet />
          </div>
        </main>

      </div>
    </div>
  )
}