import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ToolGrid from './components/ToolGrid';
import CategorySection from './components/CategorySection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ToolGrid />
      <CategorySection />
      <Footer />
    </main>
  );
}
