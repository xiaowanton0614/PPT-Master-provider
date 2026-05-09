import { Navigate, Route, Routes } from "react-router-dom";
import { GeneratePage } from "./pages/GeneratePage";
import { ResultPage } from "./pages/ResultPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/generate" replace />} />
      <Route path="/generate" element={<GeneratePage />} />
      <Route path="/result" element={<ResultPage />} />
    </Routes>
  );
}
