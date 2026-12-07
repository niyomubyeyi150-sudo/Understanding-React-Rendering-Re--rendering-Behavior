
import { useState } from "react";
import Example1 from "./examples/Example1";
import Example2 from "./examples/Example2";

function App() {
  const [example1Console, setExample1Console] = useState("");
  const [example1Screen, setExample1Screen] = useState("");
  const [example2Console, setExample2Console] = useState("");
  const [example2Screen, setExample2Screen] = useState("");
  const [saved, setSaved] = useState(false);

  function saveObservations() {
    setSaved(true);
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#242332]">
      {/* HEADER */}
      <header className="border-b border-[#eae7ef] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7158d9] font-black text-white">
              RD
            </div>

            <div>
              <h1 className="text-lg font-extrabold">
                Render Detective
              </h1>
              <p className="text-xs text-gray-400">
                React learning workspace
              </p>
            </div>
          </a>

          <span className="rounded-full bg-purple-50 px-4 py-2 text-xs font-bold text-[#7158d9]">
            PART B · OBSERVE
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        {/* HERO SECTION */}
        <section className="mb-12">
          <p className="text-xs font-extrabold tracking-[2px] text-[#7158d9]">
            IN-CLASS ACTIVITY · 15 MINUTES
          </p>

          <div className="mt-4 grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Discover what happens when
                <span className="text-[#7158d9]">
                  {" "}React renders.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-8 text-gray-500 sm:text-base">
                Explore two interactive experiments. Trigger updates,
                watch component render messages in your browser console,
                and observe how the user interface changes.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#experiments"
                  className="rounded-xl bg-[#7158d9] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#5c43c4]"
                >
                  Start experiments
                </a>

                <a
                  href="#notebook"
                  className="rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-sm font-bold text-gray-600 transition hover:border-[#7158d9] hover:text-[#7158d9]"
                >
                  My observations
                </a>
              </div>
            </div>

            {/* RENDER FLOW VISUAL */}
            <div className="rounded-3xl border border-[#eae7ef] bg-white p-6 shadow-sm sm:p-8">
              <p className="text-xs font-extrabold tracking-widest text-gray-400">
                THE REACT RENDER CYCLE
              </p>

              <div className="mt-6 space-y-3">
                {[
                  {
                    number: "01",
                    title: "Trigger",
                    description: "Something tells React an update may be needed.",
                  },
                  {
                    number: "02",
                    title: "Render",
                    description: "React calls components to calculate the UI.",
                  },
                  {
                    number: "03",
                    title: "Commit",
                    description: "React applies necessary changes to the DOM.",
                  },
                ].map((step, index) => (
                  <div key={step.number}>
                    <div className="flex items-center gap-4 rounded-xl bg-[#f8f6fd] p-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#7158d9] text-xs font-extrabold text-white">
                        {step.number}
                      </span>

                      <div>
                        <h3 className="text-sm font-extrabold">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-gray-500">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    {index !== 2 && (
                      <div className="ml-9 h-3 border-l-2 border-dashed border-[#c9bdf0]" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* HOW TO COMPLETE PART B */}
        <section className="mb-12 grid gap-4 sm:grid-cols-3">
          {[
            {
              number: "01",
              title: "Run",
              description: "Interact with the buttons in each experiment.",
            },
            {
              number: "02",
              title: "Observe",
              description: "Watch the messages in your browser console.",
            },
            {
              number: "03",
              title: "Record",
              description: "Write down what prints and what changes.",
            },
          ].map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-[#eae7ef] bg-white p-5"
            >
              <span className="text-sm font-extrabold text-[#7158d9]">
                {item.number}
              </span>

              <h3 className="mt-3 font-bold">{item.title}</h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                {item.description}
              </p>
            </div>
          ))}
        </section>

        {/* EXPERIMENTS GRID */}
        <section id="experiments" className="mb-14 scroll-mt-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold tracking-[2px] text-[#7158d9]">
                HANDS-ON EXPERIMENTS
              </p>

              <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                Observe React in action
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Run each experiment and compare its rendering behavior.
              </p>
            </div>

            <span className="rounded-full bg-purple-50 px-4 py-2 text-xs font-bold text-[#7158d9]">
              2 EXPERIMENTS
            </span>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            <div id="example-1" className="min-w-0">
              <Example1 />
            </div>

            <div id="example-2" className="min-w-0">
              <Example2 />
            </div>
          </div>
        </section>

        {/* OBSERVATION NOTEBOOK */}
        <section id="notebook" className="scroll-mt-8">
          <div className="mb-7">
            <p className="text-xs font-extrabold tracking-[2px] text-[#7158d9]">
              YOUR LEARNING NOTES
            </p>

            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Observation notebook
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
              Record your actual findings after testing each experiment.
              Use the browser console and the visible UI as your evidence.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* EXAMPLE 1 NOTES */}
            <div className="rounded-2xl border border-[#eae7ef] bg-white p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-sm font-extrabold text-[#7158d9]">
                  01
                </span>

                <div>
                  <h3 className="font-extrabold">
                    Example 1 — State Update
                  </h3>
                  <p className="text-xs text-gray-400">
                    Observe the counter component
                  </p>
                </div>
              </div>

              <label
                htmlFor="example1-console"
                className="block text-sm font-semibold"
              >
                What printed in the console after each click?
              </label>

              <textarea
                id="example1-console"
                value={example1Console}
                onChange={(event) => {
                  setExample1Console(event.target.value);
                  setSaved(false);
                }}
                placeholder="Record the render messages you observed..."
                className="mt-2 min-h-28 w-full resize-y rounded-xl border border-gray-200 p-4 text-sm leading-6 outline-none transition focus:border-[#7158d9] focus:ring-2 focus:ring-purple-100"
              />

              <label
                htmlFor="example1-screen"
                className="mt-5 block text-sm font-semibold"
              >
                What changed on the screen?
              </label>

              <textarea
                id="example1-screen"
                value={example1Screen}
                onChange={(event) => {
                  setExample1Screen(event.target.value);
                  setSaved(false);
                }}
                placeholder="Describe what happened to the counter..."
                className="mt-2 min-h-28 w-full resize-y rounded-xl border border-gray-200 p-4 text-sm leading-6 outline-none transition focus:border-[#7158d9] focus:ring-2 focus:ring-purple-100"
              />
            </div>

            {/* EXAMPLE 2 NOTES */}
            <div className="rounded-2xl border border-[#eae7ef] bg-white p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-sm font-extrabold text-[#7158d9]">
                  02
                </span>

                <div>
                  <h3 className="font-extrabold">
                    Example 2 — Parent and Child
                  </h3>
                  <p className="text-xs text-gray-400">
                    Observe component rendering
                  </p>
                </div>
              </div>

              <label
                htmlFor="example2-console"
                className="block text-sm font-semibold"
              >
                What printed in the console after each click?
              </label>

              <textarea
                id="example2-console"
                value={example2Console}
                onChange={(event) => {
                  setExample2Console(event.target.value);
                  setSaved(false);
                }}
                placeholder="Record the parent and child render messages..."
                className="mt-2 min-h-28 w-full resize-y rounded-xl border border-gray-200 p-4 text-sm leading-6 outline-none transition focus:border-[#7158d9] focus:ring-2 focus:ring-purple-100"
              />

              <label
                htmlFor="example2-screen"
                className="mt-5 block text-sm font-semibold"
              >
                What changed on the screen?
              </label>

              <textarea
                id="example2-screen"
                value={example2Screen}
                onChange={(event) => {
                  setExample2Screen(event.target.value);
                  setSaved(false);
                }}
                placeholder="Describe what happened to the parent and child..."
                className="mt-2 min-h-28 w-full resize-y rounded-xl border border-gray-200 p-4 text-sm leading-6 outline-none transition focus:border-[#7158d9] focus:ring-2 focus:ring-purple-100"
              />
            </div>
          </div>

          {/* SAVE NOTES */}
          <div className="mt-6 flex flex-col gap-5 rounded-2xl bg-[#242332] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-bold">Your observations</h3>

              <p className="mt-1 text-sm leading-6 text-gray-300">
                Keep your findings together as you complete Part B.
              </p>
            </div>

            <button
              onClick={saveObservations}
              className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#242332] transition hover:bg-purple-50"
            >
              Save observations
            </button>
          </div>

          {saved && (
            <p
              role="status"
              className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-800"
            >
              Your observations are saved in the current page session.
            </p>
          )}
        </section>
      </main>

      {/* FOOTER */}
      <footer className="mt-12 border-t border-[#eae7ef] bg-white px-6 py-7 text-center">
        <p className="text-sm font-bold text-[#242332]">
          Render Detective
        </p>

        <p className="mt-2 text-xs text-gray-400">
          Learn React by observing, experimenting, and understanding.
        </p>
      </footer>
    </div>
  );
}

export default App;
