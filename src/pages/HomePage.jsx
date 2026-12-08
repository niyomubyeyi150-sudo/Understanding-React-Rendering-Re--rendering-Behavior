
import { Link } from "react-router-dom";

import {
  BookOpen,
  Eye,
  RefreshCw,
  Zap,
  Users,
  ChartNoAxesCombined,
  Clock3,
  CheckCircle2,
  ArrowUpRight,
  TrendingUp,
  Activity,
} from "lucide-react";

// ==========================================
// ASSIGNMENT DATA
// ==========================================

const assignmentParts = [
  {
    letter: "A",
    title: "Explain",
    description: "Understand React's trigger, render, and commit phases.",
    duration: 10,
    icon: BookOpen,
    href: "/explain",
  },
  {
    letter: "B",
    title: "Observe",
    description: "Run experiments and observe component rendering.",
    duration: 15,
    icon: Eye,
    href: "/observe",
  },
  {
    letter: "C",
    title: "Preserve or Reset",
    description: "Discover how React preserves and resets component state.",
    duration: 15,
    icon: RefreshCw,
    href: "/preserve-reset",
  },
  {
    letter: "D",
    title: "Reduce Work",
    description: "Compare rendering behavior using React.memo.",
    duration: 15,
    icon: Zap,
    href: "/reduce-work",
  },
  {
    letter: "E",
    title: "Build",
    description: "Create reusable ContactCard and ContactList components.",
    duration: 25,
    icon: Users,
    href: "/build",
  },
  {
    letter: "F",
    title: "Explain",
    description: "Use React DevTools Profiler to investigate renders.",
    duration: 10,
    icon: ChartNoAxesCombined,
    href: "/profiler",
  },
];

// ==========================================
// HOME PAGE
// ==========================================

function HomePage() {
  const totalDuration = assignmentParts.reduce(
    (total, part) => total + part.duration,
    0
  );

  const learningStages = [
    {
      title: "Understand",
      description: "Learn how rendering works.",
      number: "01–02",
    },
    {
      title: "Investigate",
      description: "Explore state and rendering behavior.",
      number: "03–04",
    },
    {
      title: "Build and analyze",
      description: "Create components and profile renders.",
      number: "05–06",
    },
  ];

  return (
    <div
      id="home"
      className="mx-auto w-full max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10"
    >
      {/* ======================================
          DASHBOARD HEADING
      ====================================== */}

      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[2px] text-[#8068d9]">
            Learning dashboard
          </p>

          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#25243a] sm:text-4xl">
            Your workspace
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
            Explore, experiment, and understand how React handles
            component rendering.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-[#e9e6f0] bg-white px-4 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f1edfc] text-[#7158d9]">
            <Activity size={20} />
          </div>

          <div>
            <p className="text-xs font-bold text-gray-400">
              PROJECT STATUS
            </p>

            <p className="mt-1 text-sm font-extrabold text-[#25243a]">
              Learning in progress
            </p>
          </div>
        </div>
      </section>

      {/* ======================================
          STATISTICS CARDS
      ====================================== */}

      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {/* TOTAL DURATION */}

        <div className="rounded-2xl border border-[#e9e6f0] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-500">
              Total duration
            </span>

            <Clock3 size={19} className="text-[#8068d9]" />
          </div>

          <div className="mt-4 flex items-end gap-2">
            <h2 className="text-3xl font-extrabold text-[#25243a]">
              {totalDuration}
            </h2>

            <span className="mb-1 text-sm font-semibold text-gray-400">
              minutes
            </span>
          </div>

          <p className="mt-2 text-xs text-gray-400">
            Planned assignment time
          </p>
        </div>

        {/* ASSIGNMENT PARTS */}

        <div className="rounded-2xl border border-[#e9e6f0] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-500">
              Assignment parts
            </span>

            <BookOpen size={19} className="text-[#8068d9]" />
          </div>

          <div className="mt-4 flex items-end gap-2">
            <h2 className="text-3xl font-extrabold text-[#25243a]">
              06
            </h2>

            <span className="mb-1 text-sm font-semibold text-gray-400">
              compulsory
            </span>
          </div>

          <p className="mt-2 text-xs text-gray-400">
            Six learning activities
          </p>
        </div>

        {/* COMPLETED PARTS */}

        <div className="rounded-2xl border border-[#e9e6f0] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-500">
              Completed parts
            </span>

            <CheckCircle2 size={19} className="text-[#8068d9]" />
          </div>

          <div className="mt-4 flex items-end gap-2">
            <h2 className="text-3xl font-extrabold text-[#25243a]">
              0/6
            </h2>

            <span className="mb-1 text-sm font-semibold text-gray-400">
              completed
            </span>
          </div>

          <p className="mt-2 text-xs text-gray-400">
            Progress tracking to be added
          </p>
        </div>

        {/* PRACTICAL ACTIVITY */}

        <div className="rounded-2xl border border-[#e9e6f0] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-500">
              Practical activity
            </span>

            <TrendingUp size={19} className="text-[#8068d9]" />
          </div>

          <div className="mt-4 flex items-end gap-2">
            <h2 className="text-3xl font-extrabold text-[#25243a]">
              25
            </h2>

            <span className="mb-1 text-sm font-semibold text-gray-400">
              minutes
            </span>
          </div>

          <p className="mt-2 text-xs text-gray-400">
            Dedicated to building in Part E
          </p>
        </div>
      </section>

      {/* ======================================
          ANALYTICS SECTION
      ====================================== */}

      <section className="mt-8 grid gap-6 xl:grid-cols-[1.5fr_0.8fr]">

        {/* TIME DISTRIBUTION */}

        <div className="rounded-2xl border border-[#e9e6f0] bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#8068d9]">
                Assignment analytics
              </p>

              <h2 className="mt-2 text-xl font-extrabold text-[#25243a]">
                Time distribution
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                Planned time for each compulsory activity
              </p>
            </div>

            <span className="rounded-lg bg-[#f1edfc] px-3 py-2 text-xs font-bold text-[#7158d9]">
              {totalDuration} MIN TOTAL
            </span>
          </div>

          <div className="mt-8 space-y-5">
            {assignmentParts.map((part) => {
              const percentage =
                (part.duration / totalDuration) * 100;

              return (
                <div key={part.letter}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f1edfc] text-xs font-extrabold text-[#7158d9]">
                        {part.letter}
                      </span>

                      <span className="truncate text-sm font-bold text-[#39374b]">
                        {part.title}
                      </span>
                    </div>

                    <span className="shrink-0 text-sm font-bold tabular-nums text-[#25243a]">
                      {part.duration} min
                    </span>
                  </div>

                  <div
                    className="h-2.5 overflow-hidden rounded-full bg-[#f0eef5]"
                    role="progressbar"
                    aria-label={`${part.title} planned time`}
                    aria-valuenow={part.duration}
                    aria-valuemin={0}
                    aria-valuemax={totalDuration}
                  >
                    <div
                      className="h-full rounded-full bg-[#8068d9] transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-7 border-t border-[#eeeaf3] pt-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-400">
                Total planned learning time
              </span>

              <span className="text-sm font-extrabold text-[#25243a]">
                {totalDuration} minutes
              </span>
            </div>
          </div>
        </div>

        {/* LEARNING OVERVIEW */}

        <div className="flex flex-col rounded-2xl border border-[#e9e6f0] bg-white p-6 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-wider text-[#8068d9]">
            Learning overview
          </p>

          <h2 className="mt-2 text-xl font-extrabold text-[#25243a]">
            Your six activities
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            This assignment takes you from understanding React's
            rendering process to building and analyzing components.
          </p>

          <div className="mt-7 flex-1 space-y-4">
            {learningStages.map((item) => (
              <div
                key={item.number}
                className="flex gap-4 border-b border-[#f0eef5] pb-4 last:border-0"
              >
                <span className="flex h-9 shrink-0 items-center justify-center rounded-lg bg-[#f1edfc] px-2 text-xs font-extrabold text-[#7158d9]">
                  {item.number}
                </span>

                <div>
                  <h3 className="text-sm font-extrabold text-[#39374b]">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-gray-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <a
            href="#assignment"
            className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-[#7158d9] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#5e47c0]"
          >
            View learning roadmap
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      {/* ======================================
          ASSIGNMENT ROADMAP
      ====================================== */}

      <section
        id="assignment"
        className="mt-12 scroll-mt-28"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold tracking-[2px] text-[#7158d9]">
              YOUR LEARNING ROADMAP
            </p>

            <h2 className="mt-2 text-2xl font-extrabold text-[#25243a]">
              Assignment activities
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Select an activity to explore its learning section.
            </p>
          </div>

          <span className="rounded-full border border-[#e9e6f0] bg-white px-4 py-2 text-xs font-bold text-gray-500">
            6 COMPULSORY PARTS
          </span>
        </div>

        {/* CLICKABLE ASSIGNMENT CARDS */}

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {assignmentParts.map((part) => {
            const Icon = part.icon;

            return (
              <Link
                key={part.letter}
                to={part.href}
                className="group block rounded-2xl border border-[#e9e6f0] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c9bdf0] hover:shadow-lg hover:shadow-purple-100/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7158d9] focus-visible:ring-offset-2"
                aria-label={`Open Part ${part.letter}: ${part.title}`}
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f1edfc] text-[#7158d9] transition group-hover:bg-[#7158d9] group-hover:text-white">
                    <Icon size={20} />
                  </span>

                  <span className="rounded-full bg-gray-50 px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-gray-400">
                    {part.duration} MIN
                  </span>
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#7158d9]">
                  PART {part.letter}
                </p>

                <h3 className="mt-1 flex items-center justify-between font-extrabold text-[#25243a]">
                  {part.title}

                  <ArrowUpRight
                    size={17}
                    className="text-gray-300 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#7158d9]"
                  />
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  {part.description}
                </p>

                <div className="mt-5 border-t border-[#f0eef5] pt-4">
                  <span className="text-xs font-bold text-[#7158d9]">
                    Open activity
                    <span className="ml-2 transition group-hover:ml-3">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ======================================
          FOOTER NOTE
      ====================================== */}

      <section className="mt-10 flex flex-col gap-3 rounded-2xl bg-[#242332] p-6 text-white sm:flex-row sm:items-center">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
          <ChartNoAxesCombined size={21} />
        </div>

        <div>
          <h3 className="font-bold">
            Learn by observing, not guessing.
          </h3>

          <p className="mt-1 text-sm leading-6 text-gray-300">
            Keep your browser console open while testing the experiments.
            Record what actually happens in each component.
          </p>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
