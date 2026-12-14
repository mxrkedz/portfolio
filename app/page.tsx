import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Hero } from '@/components/Hero';
import { Footer } from '@/components/layouts/Footer';
import Navbar from '@/components/layouts/Navbar';
import { Projects } from '@/components/Projects';
import { Events } from '@/components/Events';
import { getEvents } from '@/lib/events';
import { siteUrl } from '@/lib/site';
import { socials } from '@/lib/socials';

// Tells search engines who this site is about.
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'John Mark Pabelico',
  jobTitle: 'Full Stack Web Developer',
  url: siteUrl,
  sameAs: socials
    .filter((social) => social.name !== 'Discord')
    .map((social) => social.href),
};

export default async function Page() {
  const events = (await getEvents()).filter((event) => event.photos.length);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <Navbar showEvents={events.length > 0} />
      {/* Every other section is shaded, whether or not Events is shown. */}
      <main
        id="main"
        tabIndex={-1}
        className="[&>section:nth-child(even)]:bg-zinc-100 dark:[&>section:nth-child(even)]:bg-[#1a1a1a]"
      >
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
