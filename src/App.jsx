import { useState } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Projects from "./sections/Projects.jsx";
import Experience from "./sections/Experience.jsx";
import Contact from "./sections/Contact.jsx";
import { profile } from "./data/profile.js";

// App arranges the sections in order. It also holds the project filter,
// because both the hero's route links and the Projects section change it.
export default function App() {
  const [category, setCategory] = useState("All");

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero onSelectRoute={setCategory} />
        <About />
        <Projects category={category} onCategoryChange={setCategory} />
        <Experience />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container">
          <p>
            © {new Date().getFullYear()} {profile.fullName}. Built with React and Vite.
          </p>
        </div>
      </footer>
    </>
  );
}
