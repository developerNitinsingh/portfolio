import { Routes, Route } from "react-router-dom";
import AnimatedBackground from "./components/AnimatedBackground";
import CustomCursor from "./components/CustomCursor";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--color-ink)] text-[var(--color-paper)]">
      <CustomCursor />
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10 pt-[73px]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
