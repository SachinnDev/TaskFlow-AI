
import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import BoardPage from "./pages/BoardPage";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>

      <Route path="/" element={<Dashboard />} />
      <Route path="/board/:id" element={<BoardPage />} />  
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;
