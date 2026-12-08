
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  BookOpen,
  Eye,
  RefreshCw,
  Zap,
  Users,
  ChartNoAxesCombined,
} from "lucide-react";

const navigation = [
  {
    label: "Workspace",
    items: [
      {
        title: "Overview",
        to: "/",
        icon: LayoutDashboard,
        description: "Assignment dashboard",
        end: true,
      },
    ],
  },
  {
    label: "Assignment",
    items: [
      {
        title: "A · Explain",
        to: "/explain",
        icon: BookOpen,
        description: "Rendering fundamentals",
      },
      {
        title: "B · Observe",
        to: "/observe",
        icon: Eye,
        description: "Rendering experiments",
      },
      {
        title: "C · Preserve or Reset",
        to: "/preserve-reset",
        icon: RefreshCw,
        description: "Understanding component state",
      },
      {
        title: "D · Reduce Work",
        to: "/reduce-work",
        icon: Zap,
        description: "Optimizing component renders",
      },
      {
        title: "E · Build",
        to: "/build",
        icon: Users,
        description: "Reusable contact components",
      },
      {
        title: "F · Profiler",
        to: "/profiler",
        icon: ChartNoAxesCombined,
        description: "Analyze component renders",
      },
    ],
  },
];

function Sidebar() {
  return (
    <aside className="group/sidebar fixed left-0 top-[73px] z-[60] hidden h-[calc(100vh-73px)] w-[76px] overflow-visible bg-white transition-[width] duration-300 ease-in-out hover:w-64 lg:block">
      <div className="flex h-full flex-col overflow-hidden border-r border-[#e9e6f0] bg-white p-3 shadow-sm">

        {/* BRAND */}

        <div className="mb-7 flex h-12 shrink-0 items-center gap-3 overflow-hidden rounded-xl bg-[#f7f5fc] px-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7158d9] text-xs font-black text-white">
            RD
          </div>

          <div className="min-w-0 whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover/sidebar:opacity-100">
            <p className="text-xs font-extrabold text-[#25243a]">
              Learning workspace
            </p>
            <p className="text-[10px] text-gray-400">
              React rendering
            </p>
          </div>
        </div>

        {/* NAVIGATION */}

        <nav aria-label="Main navigation" className="space-y-7">
          {navigation.map((group) => (
            <div key={group.label}>
              <p className="mb-3 h-4 overflow-hidden whitespace-nowrap px-3 text-[10px] font-extrabold uppercase tracking-[1.5px] text-gray-400 opacity-0 transition-opacity duration-200 group-hover/sidebar:opacity-100">
                {group.label}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      title={item.title}
                      className={({ isActive }) =>
                        `flex h-12 items-center gap-3 overflow-hidden rounded-xl px-3 transition-colors ${
                          isActive
                            ? "bg-[#f1edfc] text-[#7158d9]"
                            : "text-gray-500 hover:bg-[#f5f2fc] hover:text-[#7158d9]"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            size={20}
                            strokeWidth={isActive ? 2.4 : 1.8}
                            className="shrink-0"
                          />

                          <div className="min-w-0 whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover/sidebar:opacity-100">
                            <p className="text-sm font-bold">
                              {item.title}
                            </p>
                            <p className="text-[11px] text-gray-400">
                              {item.description}
                            </p>
                          </div>
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* FOOTER */}

        <div className="mt-auto flex h-16 shrink-0 items-center gap-3 overflow-hidden border-t border-[#eeeaf3] px-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f1edfc] text-xs font-extrabold text-[#7158d9]">
            26
          </div>

          <div className="min-w-0 whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover/sidebar:opacity-100">
            <p className="text-xs font-semibold text-gray-500">
              Render Detective
            </p>
            <p className="text-[10px] text-gray-400">
              Learning Project
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
