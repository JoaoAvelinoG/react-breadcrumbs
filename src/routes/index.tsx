import { Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import { CommonLogoLoader } from "../commons/CommonLogoLoader";

// Lazy loading dos componentes
const Home = lazy(() => import("../pages/Home"));
const Sobre = lazy(() => import("../pages/Sobre"));
const Contato = lazy(() => import("../pages/Contato"));

// Componente de fallback para loading
const PageLoader = () => (
  <div className="flex justify-center items-center min-h-screen">
    <CommonLogoLoader />
  </div>
);

export const AppRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/contato" element={<Contato />} />
      </Routes>
    </Suspense>
  );
};
