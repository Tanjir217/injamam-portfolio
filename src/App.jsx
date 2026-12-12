import { usePortfolioInteractions } from './hooks/usePortfolioInteractions';
import '../style.css';
import MainLayout from './layouts/MainLayout';
import About from './pages/About';
import Services from './pages/Services';
import Works from './pages/Works';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import Footer from './components/Footer';

export default function App() {
  usePortfolioInteractions();
  return (
    <MainLayout>
      <About />
      <Services />
      <Works />
      <Testimonials />
      <Contact />
      <Footer />
    </MainLayout>
  );
}
