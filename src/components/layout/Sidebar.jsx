
import {
  BookOpen,
  Eye,
  RefreshCw,
  Zap,
  Users,
  ChartNoAxesCombined,
  LayoutDashboard,
} from "lucide-react";

const navigation = [
  {
    label: "Workspace",
    items: [
      {
        title: "Overview",
        href: "#home",
        icon: LayoutDashboard,
        description: "Assignment overview",
      },
    ],
  },
  {
    label: "Assignment · 6 Parts",
    items: [
      {
        title: "A · Explain",
        href: "#part-a",
        icon: BookOpen,
        description: "Understand rendering",
      },
      {
        title: "B · Observe",
        href: "#part-b",
        icon: Eye,
        description: "Run experiments",
      },
      {
        title: "C · Preserve or Reset",
        href: "#part-c",
        icon: RefreshCw,
        description: "Understand state",
      },
      {
        title: "D · Reduce Work",
        href: "#part-d",
        icon: Zap,
        description: "Reduce unnecessary renders",
      },
      {
        title: "E · Build",
        href: "#part-e",
        icon: Users,
        description: "Build contact components",
      },
      {
        title: "F · Explain",
        href: "#part-f",
        icon: ChartNoAxesCombined,
        description: "Explore the Profiler",
      },
    ],
  },
];

function Sidebar() {
  return (
    <aside className="group/sidebar sticky top-[73px] hidden h-[calc(100vh-73px)] w-[76px] shrink-0 border-r border-[#e9e6f0] bg-white transition-[width] duration-300 ease-in-out hover:w-64 lg:block">
      <div className="flex h-full flex-col overflow-x-hidden overflow-y-auto p-3">
        {/* BRAND MARK */}
        <div className="mb-7 flex h-12 items-center gap-3 overflow-hidden rounded-xl bg-[#f7f5fc] px-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7158d9] text-xs font-black text-white">
            RD
          </div>

          <div className="min-w-0 opacity-0 transition-opacity delay-75 duration-200 group-hover/sidebar:opacity-100">
            <p className="whitespace-nowrap text-xs font-extrabold text-[#25243a]">
              Learning workspace
            </p>
            <p className="whitespace-nowrap text-[10px] text-gray-400">
              React rendering
            </p>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav aria-label="Main navigation" className="space-y-7">
          {navigation.map((group) => (
            <div key={group.label}>
              <p className="mb-3 h-4 overflow-hidden whitespace-nowrap px-3 text-[10px] font-extrabold uppercase tracking-[1.5px] text-gray-400 opacity-0 transition-opacity group-hover/sidebar:opacity-100">
                {group.label}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      title={item.title}
                      className="flex h-12 items-center gap-3 overflow-hidden rounded-xl px-3 text-gray-500 transition hover:bg-[#f5f2fc] hover:text-[#7158d9]"
                    >
                      <Icon
                        size={20}
                        strokeWidth={1.8}
                        className="shrink-0"
                      />

                      <div className="min-w-0 opacity-0 transition-opacity delay-75 duration-200 group-hover/sidebar:opacity-100">
                        <p className="whitespace-nowrap text-sm font-bold">
                          {item.title}
                        </p>

                        <p className="whitespace-nowrap text-[11px] text-gray-400">
                          {item.description}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* FOOTER */}
        <div className="mt-auto flex h-16 items-center gap-3 overflow-hidden border-t border-[#eeeaf3] px-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f1edfc] text-xs font-extrabold text-[#7158d9]">
            26
          </div>

          <div className="min-w-0 whitespace-nowrap opacity-0 transition-opacity delay-75 duration-200 group-hover/sidebar:opacity-100">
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
