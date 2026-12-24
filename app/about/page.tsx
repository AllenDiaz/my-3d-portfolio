import Navbar from '@/components/Navbar';
import AboutMe from '@/components/AboutMe';
import Footer from '@/components/Footer';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#070b12]">
      <Navbar />
      <div className="pt-20">
        <AboutMe />
      </div>
      <Footer />
    </main>
  );
}
