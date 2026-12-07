import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Team from '@/components/Team';
import Gallery from '@/components/Gallery';
import Academy from '@/components/Academy';
import Booking from '@/components/Booking';
import Locations from '@/components/Locations';
import Media from '@/components/Media';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Team />
        <Gallery />
        <Booking />
        <Academy />
        <Locations />
        <Media />
      </main>
      <Footer />
    </>
  );
}
