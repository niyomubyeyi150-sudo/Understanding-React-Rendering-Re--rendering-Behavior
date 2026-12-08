
import Header from "./Header";
import Sidebar from "./Sidebar";

function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#f7f7fb] text-[#25243a]">
      <Header />

      <div className="flex min-h-[calc(100vh-73px)]">
        <Sidebar />

        <main className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
