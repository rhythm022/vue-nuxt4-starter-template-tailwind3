import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import Hero from './components/Hero';
import QuickAccess from './components/QuickAccess';
import FeaturedShips from './components/FeaturedShips';
import HotDeals from './components/HotDeals';
import LatestNews from './components/LatestNews';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <QuickAccess />
        <FeaturedShips />
        <HotDeals />
        <LatestNews />
      </main>
      <Footer />
    </div>
  );
}
