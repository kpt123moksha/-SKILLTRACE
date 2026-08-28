import {
  LayoutDashboard,
  Users,
  BrainCircuit,
  BriefcaseBusiness,
  BarChart3,
  Settings,
  GraduationCap,
  Siren,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: "Dashboard",
      path: "/",
    },
    {
      icon: Users,
      label: "Trainees",
      path: "/trainees",
    },
    {
      icon: BrainCircuit,
      label: "AI Skill Intelligence",
      path: "/ai-intelligence",
    },
    {
      icon: Siren,
      label: "Intervention Center",
      path: "/interventions",
    },
    {
      icon: BriefcaseBusiness,
      label: "Employment Outcomes",
      path: "/employment",
    },
    {
      icon: BarChart3,
      label: "Impact Analytics",
      path: "/analytics",
    },
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white flex flex-col border-r border-slate-800">
      
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-xl">
          <GraduationCap size={24} />
        </div>

        <div>
          <h1 className="text-xl font-bold">
            SKILL<span className="text-blue-500">TRACE</span>
          </h1>

          <p className="text-xs text-slate-400">
            Skilling Intelligence
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`w-full flex items-center gap-3 px-4 py-3 mb-2 rounded-xl text-sm transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-slate-900 hover:text-white"
              }`}
            >
              <Icon size={19} />

              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Settings */}
      <div className="p-4 border-t border-slate-800">
        <button className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2">
          <Settings size={18} />

          Settings
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;