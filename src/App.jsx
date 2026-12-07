
import "./Components/Portfolio/Portfolio.css";

import About from "./Components/Portfolio/About";
import Home from "./Components/Portfolio/Home";
import Education from "./Components/Portfolio/Education";
import Contact from "./Components/Portfolio/Contact";
import Navbar from "./Components/Portfolio/Navbar";
import Projects from "./Components/Portfolio/Project";
import Skills from "./Components/Portfolio/Skills";
import Particles from "./Components/Portfolio/Particles";

function App() {
  return (
    <>
<Particles/>

      <Navbar />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </>
  );
}

export default App;
