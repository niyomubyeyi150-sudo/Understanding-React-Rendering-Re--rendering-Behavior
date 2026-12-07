
import { useState } from "react";

function ChildComponent() {
  console.log("Example 2: Child component rendered");

  return (
    <div className="rounded-xl border border-[#e8e5ef] bg-white p-5">
      <p className="text-xs font-bold tracking-widest text-[#7158d9]">
        CHILD COMPONENT
      </p>
      <h4 className="mt-2 text-lg font-bold text-[#242332]">
        I am the child
      </h4>
      <p className="mt-2 text-sm leading-6 text-gray-500">
        I have no state of my own, but I can render again when my
        parent renders.
      </p>
    </div>
  );
}

function Example2() {
  console.log("Example 2: Parent component rendered");

  const [count, setCount] = useState(0);

  return (
    <div className="rounded-2xl border border-[#e8e5ef] bg-white p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold tracking-widest text-[#7158d9]">
            EXPERIMENT 02
          </p>
          <h3 className="mt-2 text-xl font-bold text-[#242332]">
            Parent and Child Rendering
          </h3>
        </div>
        <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-[#7158d9]">
          Components
        </span>
      </div>

      <p className="text-sm leading-6 text-gray-500">
        Click the button to update the parent's state. Watch the
        console to see whether the child component renders again.
      </p>

      <div className="my-7 rounded-2xl bg-[#f8f6fd] p-6">
        <div className="mb-5 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
            Parent counter
          </p>
          <p className="my-3 text-5xl font-extrabold text-[#7158d9]">
            {count}
          </p>
          <button
            onClick={() => setCount((previous) => previous + 1)}
            className="rounded-xl bg-[#7158d9] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#5c43c4]"
          >
            Update parent
          </button>
        </div>

        <ChildComponent />
      </div>

      <div className="rounded-xl border border-purple-100 bg-purple-50 p-4">
        <p className="text-sm font-bold text-[#493a83]">
          What to observe
        </p>
        <p className="mt-2 text-sm leading-6 text-gray-600">
          The parent counter changes. Check whether the console
          also prints a message from the child component.
        </p>
      </div>
    </div>
  );
}

export default Example2;
