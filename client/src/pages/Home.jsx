import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Services  from '../sections/Services';
import Projects from '../sections/Projects';
import Contact from '../sections/Contact';
import Footer from '../components/Footer';
import Testimonials from '../sections/Testimonials';

export default function Home(){
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
