import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Hero } from '@/components/Hero';
import { Footer } from '@/components/layouts/Footer';
import Navbar from '@/components/layouts/Navbar';
import { Projects } from '@/components/Projects';
import { Events } from '@/components/Events';
import { getEvents } from '@/lib/events';

export default async function Page() {
  const events = (await getEvents()).filter((event) => event.photos.length);

  return (
    <>
      <Navbar showEvents={events.length > 0} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Events events={events} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
