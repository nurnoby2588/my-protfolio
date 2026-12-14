"use client"
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import About from "./components/About";
import Services from "./components/Services";
import Work from "./components/Work";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Skills from "./components/Skills";

export default function Home() {
  // The pre-paint script in layout.tsx restores the saved theme before the first
  // frame. The toggle only mutates the DOM + storage: the icon and every colour
  // are CSS-driven, so no React state (and no re-render that could replay the
  // hero entrance) is needed.
  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    root.classList.toggle("dark", next === "dark");
    root.setAttribute("data-theme", next);
    root.style.colorScheme = next;
    try {
      localStorage.setItem("theme", next);
    } catch { }
  };

  return (
    <>
      <Navbar onToggleTheme={toggleTheme} />
      <Header></Header>
      <About></About>
      <Services />
      <Skills />
      <Work></Work>
      <Contact></Contact>
      <Footer></Footer>
    </>
  );
}
