import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Febris from "./pages/Projects/Febris";
import Prognosis from "./pages/Projects/Prognosis";
import Daneion from "./pages/Projects/Daneion";
import VOXChater from "./pages/Projects/VOXChater";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/febris" element={<Febris />} />
        <Route path="/projects/prognosis" element={<Prognosis />} />
        <Route path="/projects/daneion" element={<Daneion />} />
        <Route path="/projects/voxchater" element={<VOXChater />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
