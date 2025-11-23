import { useState } from "react";
import Navigation from "./components/Navigation"; // adjust path if needed
import Home from "./pages/Home"; // adjust path if needed

// Import your actual pages if you have them:
import Education from "./pages/Education"; // or replace with your component path
import Projects from "./pages/Projects";
import Blog from "./pages/Blog";
import Connect from "./pages/Connect";

export type Page = "home" | "education" | "projects" | "blog" | "connect";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home onNavigate={setCurrentPage} />;
      case "education":
        return <Education />;
      case "projects":
        return <Projects />;
      case "blog":
        return <Blog />;
      case "connect":
        return <Connect />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <>
      {/* fixed nav; add top padding to main so content isn't hidden */}
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="pt-16">{renderPage()}</main>
    </>
  );
}
