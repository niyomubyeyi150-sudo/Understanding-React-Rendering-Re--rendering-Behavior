import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";
import HomePage from "./pages/HomePage";
import ObservePage from "./pages/ObservePage";

function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/observe" element={<ObservePage />} />

          <Route path="/explain" element={<Navigate to="/" replace />} />
          <Route path="/preserve-reset" element={<Navigate to="/" replace />} />
          <Route path="/reduce-work" element={<Navigate to="/" replace />} />
          <Route path="/build" element={<Navigate to="/" replace />} />
          <Route path="/profiler" element={<Navigate to="/" replace />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
}

export default App;