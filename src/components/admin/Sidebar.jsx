import React from "react"
import { NavLink, useNavigate } from "react-router-dom"
import {
  LayoutDashboard,
  Shield,
  HeartPulse,
  Landmark,
  TrendingUp,
  Users,
  FileText,
  LogOut
} from "lucide-react"

export default function Sidebar({ collapsed }) {

  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("token")
    sessionStorage.clear()

    navigate("/login")
  }

  const menuItems = [
    {
      section: "Dashboard",
      items: [
        { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
        { name: "Inquiry Records", path: "/admin/inquiries", icon: FileText }
      ]
    },

    {
      section: "Insurance",
      items: [
        { name: "Add Health Insurance", path: "/admin/addhealthinsurance", icon: HeartPulse },
        { name: "View Health Insurance", path: "/admin/viewhealthinsurance", icon: HeartPulse },
        { name: "Add Life Insurance", path: "/admin/addlifeinsurance", icon: Shield },
        { name: "View Life Insurance", path: "/admin/viewlifeinsurance", icon: Shield }
      ]
    },

    {
      section: "Investments",
      items: [
        { name: "Add Bonds", path: "/admin/addbonds", icon: Landmark },
        { name: "View Bonds", path: "/admin/viewbonds", icon: Landmark },
        { name: "Add Mutual Funds", path: "/admin/addmutualfunds", icon: TrendingUp },
        { name: "View Mutual Funds", path: "/admin/viewmutualfunds", icon: TrendingUp }
      ]
    },

    {
      section: "Management",
      items: [
        { name: "Users", path: "/admin/users", icon: Users }
      ]
    }
  ]

  return (
    <aside
      className={`h-screen bg-slate-900 text-white 
      transition-all duration-300
      ${collapsed ? "w-20" : "w-64"}
      flex flex-col`}
    >

      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-slate-800">
        <h1 className={`font-bold text-lg tracking-wide ${collapsed && "hidden"}`}>
          Admin Panel
        </h1>
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-4">

        {menuItems.map((section, i) => (
          <div key={i}>

            {!collapsed && (
              <p className="text-xs uppercase text-slate-500 mb-2 px-2">
                {section.section}
              </p>
            )}

            <div className="space-y-1">

              {section.items.map((item, index) => {
                const Icon = item.icon

                return (
                  <NavLink
                    key={index}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200
                      ${
                        isActive
                          ? "bg-blue-600 text-white shadow"
                          : "text-slate-400 hover:bg-slate-800 hover:text-white"
                      }`
                    }
                  >
                    <Icon size={20} />
                    {!collapsed && <span>{item.name}</span>}
                  </NavLink>
                )
              })}

            </div>

          </div>
        ))}

      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-3 rounded-xl
          text-slate-400 hover:bg-red-500 hover:text-white transition-all"
        >
          <LogOut size={18} />
          {!collapsed && "Logout"}
        </button>
      </div>

    </aside>
  )
}