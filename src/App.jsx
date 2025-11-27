import About from "./components/About";
import Hero from "./components/Hero";
import NavBar from "./components/Navbar";
import Features from "./components/Features";
import Map from "./components/Map";
import Footer from "./components/Footer";
import Objectives from "./components/Objectives.jsx";
import Controls from "./components/Controls.jsx";
import Character from "./components/Character.jsx";
import Enemies from "./components/Enemies.jsx";
import News from "./components/News.jsx";
import Community from "./components/Community.jsx";

function App() {
  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden">
      <NavBar />
      <Hero />
      <About />
      <Character />
      <Enemies />
      <Features />
      <Map />
      <Objectives />
      <Controls />
      <News />
      <Community />
      <Footer />
    </main>
  );
}

export default App;
