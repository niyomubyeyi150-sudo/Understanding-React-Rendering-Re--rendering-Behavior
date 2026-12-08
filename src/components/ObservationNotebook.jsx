
import { useState } from "react";
import { ClipboardList, Save, CheckCircle2 } from "lucide-react";

const initialObservations = {
  example1Console: "",
  example1Screen: "",
  example2Console: "",
  example2Screen: "",
};

const fields = [
  {
    name: "example1Console",
    title: "Example 1 — Console output",
    description: "What message appeared after increasing the counter?",
    placeholder: "Example: Example 1: Counter component rendered...",
  },
  {
    name: "example1Screen",
    title: "Example 1 — Screen changes",
    description: "What changed on the screen?",
    placeholder: "Describe what happened to the counter...",
  },
  {
    name: "example2Console",
    title: "Example 2 — Console output",
    description: "What messages appeared after updating the parent?",
    placeholder: "Record both the parent and child messages...",
  },
  {
    name: "example2Screen",
    title: "Example 2 — Screen changes",
    description: "What changed on the screen?",
    placeholder: "Describe what happened to the parent counter and child...",
  },
];

function ObservationNotebook() {
  const [observations, setObservations] = useState(initialObservations);
  const [saved, setSaved] = useState(false);

  function handleChange(event, fieldName) {
    setObservations((previous) => ({
      ...previous,
      [fieldName]: event.target.value,
    }));

    setSaved(false);
  }

  function handleSave() {
    setSaved(true);
  }

  function handleReset() {
    setObservations(initialObservations);
    setSaved(false);
  }

  return (
    <section className="rounded-2xl border border-[#e8e5ef] bg-white p-5 sm:p-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f1edfc] text-[#7158d9]">
            <ClipboardList size={21} />
          </div>

          <div>
            <h2 className="text-lg font-extrabold text-[#25243a]">
              Observation notebook
            </h2>
            <p className="text-sm text-gray-500">
              Record the results of your experiments.
            </p>
          </div>
        </div>

        {saved && (
          <span className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-xs font-bold text-green-700">
            <CheckCircle2 size={15} />
            Saved in this session
          </span>
        )}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={field.name}
              className="mb-2 block text-sm font-bold text-[#343247]"
            >
              {field.title}
            </label>

            <p className="mb-3 text-xs leading-5 text-gray-500">
              {field.description}
            </p>

            <textarea
              id={field.name}
              value={observations[field.name]}
              onChange={(event) => handleChange(event, field.name)}
              placeholder={field.placeholder}
              rows={4}
              className="w-full resize-y rounded-xl border border-[#e8e5ef] bg-[#faf9fc] p-4 text-sm leading-6 text-[#343247] outline-none transition placeholder:text-gray-400 focus:border-[#7158d9] focus:ring-2 focus:ring-purple-100"
            />
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3 border-t border-[#eeeaf3] pt-5">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 rounded-xl bg-[#7158d9] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#5c43c4]"
        >
          <Save size={16} />
          Save observations
        </button>

        <button
          onClick={handleReset}
          className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-bold text-gray-600 transition hover:border-red-200 hover:text-red-600"
        >
          Clear notebook
        </button>
      </div>

      <p className="mt-4 text-xs leading-5 text-gray-400">
        Your observations remain in the current page session. Refreshing the
        page will reset them.
      </p>
    </section>
  );
}

export default ObservationNotebook;
