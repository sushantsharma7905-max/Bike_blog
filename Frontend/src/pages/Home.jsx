import Hero from "../components/Hero";
import Categories from "../components/Categories";
import FeaturedBikes from "../components/FeaturedBikes";
import About from "../components/About";
import Newsletter from "../components/Newsletter";
import Contact from "../components/Contact";

function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedBikes />
      <About />
      <Newsletter />
      <Contact />
    </>
  );
}

export default Home;
