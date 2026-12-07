import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Education from "./components/Education/Education";
import Certifications from "./components/Certifications/Certifications";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Reveal from "./components/Reveal";


function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <Skills />
        <Reveal>

        </Reveal>

        <Projects />

        

        <Certifications />

        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;