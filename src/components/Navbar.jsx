import { Link, useLocation, useNavigate } from "react-router-dom";
import { tickerText } from "../data/siteData";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const goToSection = (sectionId) => {
    if (location.pathname !== "/") {
      navigate(`/?section=${sectionId}`);
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const navButton =
    "hidden px-5 text-[0.58rem] uppercase tracking-[0.28em] text-white/45 transition hover:text-[var(--color-acid)] md:flex md:items-center";

  return (
    <header className="fixed inset-x-0 top-0 z-50 grid grid-cols-2 border-b border-white/10 bg-[rgba(8,9,10,0.92)] backdrop-blur-xl md:grid-cols-[auto_1fr_auto]">
      <Link
        to="/"
        className="flex items-center border-r border-white/10 px-6 py-4 font-display text-2xl tracking-[0.08em] text-[var(--color-acid)] sm:px-8"
      >
        NS.
      </Link>
      <div className="hidden overflow-hidden md:flex md:items-center md:px-5">
        <div className="ticker-text whitespace-nowrap text-[0.58rem] uppercase tracking-[0.35em] text-white/20">
          {tickerText.repeat(2)}
        </div>
      </div>
      <nav className="flex border-l border-white/10">
        <button
          type="button"
          className={navButton}
          onClick={() => goToSection("about")}
        >
          About
        </button>
        <button
          type="button"
          className={navButton}
          onClick={() => goToSection("skills")}
        >
          Skills
        </button>
        <button
          type="button"
          className={navButton}
          onClick={() => goToSection("work")}
        >
          Work
        </button>
        <Link
          to="/projects"
          className={`hidden px-5 text-[0.58rem] uppercase tracking-[0.28em] transition md:flex md:items-center ${location.pathname === "/projects" ? "text-[var(--color-acid)]" : "text-white/45 hover:text-[var(--color-acid)]"}`}
        >
          Projects
        </Link>
        <button
          type="button"
          className={navButton}
          onClick={() => goToSection("feedback")}
        >
          Feedback
        </button>
        <button
          type="button"
          onClick={() => goToSection("contact")}
          className="flex items-center bg-[var(--color-acid)] px-5 py-4 font-medium uppercase tracking-[0.24em] text-[var(--color-ink)] transition hover:bg-[var(--color-acid-dim)]"
        >
          Hire Me
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
