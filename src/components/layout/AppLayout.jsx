
import Header from "./Header";
import Sidebar from "./Sidebar";

function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#f7f7fb] text-[#25243a]">
      <Header />

      <Sidebar />

      <main className="min-h-[calc(100vh-73px)] min-w-0 lg:ml-[76px]">
        {children}
      </main>
    </div>
  );
}

export default AppLayout;
