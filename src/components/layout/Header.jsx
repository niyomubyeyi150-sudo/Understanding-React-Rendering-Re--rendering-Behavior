
function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#e9e6f0] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
        {/* BRAND */}
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#7158d9] text-sm font-black text-white shadow-sm">
            RD
          </div>

          <div>
            <h1 className="text-base font-extrabold tracking-tight text-[#25243a] sm:text-lg">
              Render Detective
            </h1>

            <p className="text-xs text-gray-400">
              React learning workspace
            </p>
          </div>
        </a>

        {/* STATUS */}
        <div className="hidden items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-4 py-2 sm:flex">
          <span className="h-2 w-2 rounded-full bg-[#7158d9]" />

          <span className="text-xs font-bold text-[#7158d9]">
            INTERACTIVE LEARNING
          </span>
        </div>

        {/* MOBILE BRAND LABEL */}
        <span className="rounded-lg bg-[#f4f1fd] px-3 py-2 text-xs font-bold text-[#7158d9] sm:hidden">
          REACT LAB
        </span>
      </div>
    </header>
  );
}

export default Header;
