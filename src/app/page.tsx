import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import WhyChoose from '@/components/WhyChoose';
import Services from '@/components/Services';
import BridalMakeup from '@/components/BridalMakeup';
import Packages from '@/components/Packages';
import BeautyCare from '@/components/BeautyCare';
import NavratriSpecial from '@/components/NavratriSpecial';
import HomeService from '@/components/HomeService';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import Instagram from '@/components/Instagram';
import Contact from '@/components/Contact';
import Location from '@/components/Location';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="pb-16 md:pb-0">
        <Hero />
        <WhyChoose />
        <Services />
        <BridalMakeup />
        <Packages />
        <BeautyCare />
        <NavratriSpecial />
        <HomeService />
        <Gallery />
        <Testimonials />
        <Instagram />
        <Contact />
        <Location />
      </main>

      <Footer />
      <FloatingActions />
    </>
  );
}
