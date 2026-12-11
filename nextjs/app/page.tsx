import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import NoShortcuts from '@/components/sections/NoShortcuts';
import OnTap from '@/components/sections/OnTap';
import Flights from '@/components/sections/Flights';
import BrewDay from '@/components/sections/BrewDay';
import Taproom from '@/components/sections/Taproom';
import Overheard from '@/components/sections/Overheard';
import Faq from '@/components/sections/Faq';
import Events from '@/components/sections/Events';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <NoShortcuts />
        <OnTap />
        <Flights />
        <BrewDay />
        <Taproom />
        <Overheard />
        <Faq />
        <Events />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
