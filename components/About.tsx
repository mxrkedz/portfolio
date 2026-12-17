import { SectionHeading } from '@/components/SectionHeading';
import { TechTags } from '@/components/TechTags';

export function About() {
  const skills = [
    {
      category: 'Frontend',
      items: [
        'React.js',
        'Next.js',
        'Tailwind CSS',
        'JavaScript',
        'HTML',
        'CSS',
      ],
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Express.js', 'MongoDB', 'PHP', 'SQL'],
    },
    {
      category: 'Core & Tools',
      items: ['Java', 'C++', 'Git', 'Postman'],
    },
  ];
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading>About Me</SectionHeading>
      <div className="mt-10 grid gap-14 md:grid-cols-[1.3fr_1fr]">
        {/* A larger opening line, then body text in the site's usual muted style. */}
        <div className="max-w-[58ch] space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p className="text-xl leading-relaxed text-foreground sm:text-2xl sm:leading-relaxed">
            I am a{' '}
            <strong>Bachelor of Science in Information Technology</strong>{' '}
            graduate with a passion for building scalable, user-centric web
            applications.
          </p>
          <p>
            My journey involves deep diving into full-stack development, from
            crafting pixel-perfect interfaces with Tailwind &amp; React to
            architecting robust backends using Node.js &amp; SQL. I also have a
            creative background in graphic design and video editing, allowing me
            to bridge the gap between design and engineering.
          </p>
          <p>
            Alongside development, I work as a freelancer on production events.
          </p>
        </div>
        <div className="md:border-l md:pl-10">
          <h3 className="mb-8 font-display text-2xl font-extrabold tracking-tight md:hidden">
            Technical Skills
          </h3>
          <dl className="grid content-start gap-8">
            {skills.map((group) => (
              <div key={group.category}>
                <dt className="font-display text-lg font-bold">
                  {group.category}
                </dt>
                <dd className="mt-1">
                  <TechTags tags={group.items} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
