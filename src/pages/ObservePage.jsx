
import { Eye, Terminal, Monitor, Info, Clock3 } from "lucide-react";
import Example1 from "../examples/Example1";
import Example2 from "../examples/Example2";
import ObservationNotebook from "../components/ObservationNotebook";

function ObservePage() {
  return (
    <div id="part-b" className="mx-auto w-full max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10">
      {/* Page heading */}
      <div className="mb-8 flex flex-wrap items-start justify-between gap-5">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="rounded-lg bg-[#f1edfc] p-2 text-[#7158d9]">
              <Eye size={19} />
            </span>
            <span className="text-xs font-extrabold uppercase tracking-[1.5px] text-[#7158d9]">
              Part B · Observe
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#25243a] sm:text-4xl">
            Watch React render
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            Run two experiments to understand what happens when component
            state changes and when a parent component renders again.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[#e9e6f0] bg-white px-4 py-3">
          <Clock3 size={17} className="text-[#7158d9]" />
          <span className="text-sm font-bold text-[#343247]">15 minutes</span>
        </div>
      </div>

      {/* Instructions */}
      <section className="mb-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-[#e8e5ef] bg-white p-5">
          <div className="mb-3 flex items-center gap-2 text-[#7158d9]">
            <Terminal size={19} />
            <h2 className="text-sm font-extrabold text-[#25243a]">
              Open the browser console
            </h2>
          </div>

          <p className="text-sm leading-6 text-gray-500">
            Open your browser Developer Tools and select the Console tab.
            You will use it to observe the messages printed by React
            components.
          </p>

          <p className="mt-3 rounded-lg bg-[#f7f5fc] px-3 py-2 text-xs font-semibold text-[#7158d9]">
            Windows: Press F12 or Ctrl + Shift + J
          </p>
        </div>

        <div className="rounded-2xl border border-[#e8e5ef] bg-white p-5">
          <div className="mb-3 flex items-center gap-2 text-[#7158d9]">
            <Monitor size={19} />
            <h2 className="text-sm font-extrabold text-[#25243a]">
              Observe the screen
            </h2>
          </div>

          <p className="text-sm leading-6 text-gray-500">
            Click each experiment's button. Watch the displayed values and
            compare what changes on the screen with what appears in the
            browser console.
          </p>
        </div>
      </section>

      {/* Experiment 1 */}
      <div className="mb-8">
        <div className="mb-4">
          <p className="text-xs font-extrabold uppercase tracking-[1.5px] text-[#7158d9]">
            Experiment 01
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-[#25243a]">
            A component updates its own state
          </h2>
        </div>

        <Example1 />
      </div>

      {/* Experiment 2 */}
      <div className="mb-10">
        <div className="mb-4">
          <p className="text-xs font-extrabold uppercase tracking-[1.5px] text-[#7158d9]">
            Experiment 02
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-[#25243a]">
            A parent renders and its child renders again
          </h2>
        </div>

        <Example2 />
      </div>

      {/* Important note */}
      <div className="mb-8 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <Info size={20} className="mt-0.5 shrink-0 text-amber-600" />
        <div>
          <h3 className="text-sm font-extrabold text-amber-900">
            Important: React Strict Mode
          </h3>
          <p className="mt-2 text-sm leading-6 text-amber-800">
            Your application uses React StrictMode. In development, React
            may call components more than once to help identify problems.
            Focus on which components render after each interaction rather
            than assuming every console message represents a separate
            screen update.
          </p>
        </div>
      </div>

      {/* Observation notebook */}
      <ObservationNotebook />
    </div>
  );
}

export default ObservePage;
