import Hero from "./components/Hero";
import Products from "./components/Products";
import About from "./components/About";
import Contact from "./components/Contact";

export const revalidate = 60;

export default function Home() {
  return (
    <main>
      <Hero />
      <Products showBadges/>
      <About />
      <Contact />
    </main>
  );
}