
import { useState } from "react";

function Example1() {
  console.log("Example 1: Counter component rendered");

  const [count, setCount] = useState(0);

  return (
    <div className="rounded-2xl border border-[#e8e5ef] bg-white p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold tracking-widest text-[#7158d9]">
            EXPERIMENT 01
          </p>
          <h3 className="mt-2 text-xl font-bold text-[#242332]">
            State Update
          </h3>
        </div>
        <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-[#7158d9]">
          useState
        </span>
      </div>

      <p className="text-sm leading-6 text-gray-500">
        Click the button and observe how changing state causes this
        component to render again.
      </p>

      <div className="my-7 rounded-2xl bg-[#f8f6fd] p-7 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
          Current counter
        </p>
        <p className="my-4 text-6xl font-extrabold text-[#7158d9]">
          {count}
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => setCount((previous) => previous + 1)}
            className="rounded-xl bg-[#7158d9] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#5c43c4]"
          >
            Increase counter
          </button>

          <button
            onClick={() => setCount(0)}
            className="rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-bold text-gray-600 hover:border-[#7158d9]"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-purple-100 bg-purple-50 p-4">
        <p className="text-sm font-bold text-[#493a83]">
          What to observe
        </p>
        <p className="mt-2 text-sm leading-6 text-gray-600">
          Watch the browser console when you increase the counter.
          Notice that the displayed number also changes.
        </p>
      </div>
    </div>
  );
}

export default Example1;
