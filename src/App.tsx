import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router";
import NotFoundPage from "./pages/NotFoundPage";
import SiteHeader from "./components/layout/SiteHeader";
import AlgorithmsPage from "./pages/Algorithms";
import SiteFooter from "./components/layout/SiteFooter";

function App() {
  return (
    <>
      <SiteHeader />
      <main className="pb-16">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/algorithms" element={<AlgorithmsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}

export default App;
