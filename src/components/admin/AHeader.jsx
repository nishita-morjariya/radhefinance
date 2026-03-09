import React from "react"
import { Menu } from "lucide-react"

export default function AHeader({ collapsed, setCollapsed }) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm">
      
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="p-2 rounded-lg hover:bg-gray-100 transition"
      >
        <Menu size={20} />
      </button>

      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-500">Welcome, Admin</div>
        <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
          A
        </div>
      </div>
    </header>
  )
}