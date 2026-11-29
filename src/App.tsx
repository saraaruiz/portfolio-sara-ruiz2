import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Index from "./pages/Index";
const FlowiCaseStudy = lazy(() => import("./pages/FlowiCaseStudy"));
const SelectoCaseStudy = lazy(() => import("./pages/SelectoCaseStudy"));
const VerytelCaseStudy = lazy(() => import("./pages/VerytelCaseStudy"));
import NotFound from "./pages/NotFound";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

function Shell() {
  const { search } = useLocation();
  // ?embed=1 se usa cuando la página se muestra dentro de la ventana de proyectos del portafolio
  const embedded = new URLSearchParams(search).get("embed") === "1";

  return (
    <>
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/proyectos/flowi" element={<FlowiCaseStudy />} />
        <Route path="/proyectos/selecto" element={<SelectoCaseStudy />} />
        <Route path="/proyectos/verytel" element={<VerytelCaseStudy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
      {!embedded && <FloatingWhatsApp />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
