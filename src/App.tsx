import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Customers } from "./components/Customers";
import { Features } from "./components/Features";
import { Pricing } from "./components/Pricing";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <Customers />
      <Features />
      <Pricing />
      <Footer />
    </main>
  );
}
