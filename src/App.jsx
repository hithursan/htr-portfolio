import { useState } from "react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [showLoader, setShowLoader] = useState(true);

  return (
    <>
      {showLoader && <Loader onDone={() => setShowLoader(false)} />}

      {!showLoader && (
        <div
          className="bg-[#050806] text-[#D7DCE3]"
          style={{
            position: "relative",
            zIndex: 1,
            minHeight: "100vh",
          }}
        >
          <Navbar />
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
          <Footer />
        </div>
      )}
    </>
  );
}
export default App;