import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Home from "./components/Home/Home";
import Qualification from "./components/Qualifications/Qualifications";
import Scrollup from "./components/Scrollup/Scrollup";
import Skills from "./components/Skills/Skills";
import Work from "./components/Work/Work";

function App() {
  return (
    <>
      <Header />
      <div className="main">
        <Home />
        <About />
        <Qualification />
        <Skills />
        <Work />
        <Contact />
      </div>
      <Footer />
      <Scrollup />
    </>
  );
}

export default App;
