import { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Solution from "./components/Solution";
import Product from "./components/Product";
import Demo from "./components/Demo";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="bg-background-light text-text-body antialiased selection:bg-primary/30">
      <header>
        <Navbar />
      </header>

      <main>
        <Hero />
        <Problem />
        <Solution />
        <Product />
        <Demo />
      </main>

      <Footer />

      <Toaster />
    </div>
  );
};

export default App;
