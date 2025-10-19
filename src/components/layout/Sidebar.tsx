import { Home, Upload, Activity, Clock, Settings, LogOut } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const menuItems = [
  { title: "Dashboard", icon: Home, path: "/dashboard" },
  { title: "Upload Report", icon: Upload, path: "/upload" },
  { title: "Add Vitals", icon: Activity, path: "/vitals" },
  { title: "Timeline", icon: Clock, path: "/timeline" },
  { title: "Settings", icon: Settings, path: "/settings" },
];

export function Sidebar() {
  return (
    <aside className="w-64 bg-card border-r border-border min-h-screen flex flex-col">
      <div className="p-6">
        <div className="flex items-center gap-2 text-primary font-semibold text-lg">
          <span className="text-2xl">💚</span>
          <div>
            <div>HealthMate</div>
            <div className="text-xs text-muted-foreground font-normal">Sehat ka Smart Dost</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
              )
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.title}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-border">
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg w-full text-muted-foreground hover:bg-secondary hover:text-secondary-foreground transition-colors">
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
