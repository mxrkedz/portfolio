import { Prompter } from '@/components/Prompter';
import { SectionHeading } from '@/components/SectionHeading';

const statement =
  'I’m an Information Technology graduate who builds for the web end to end: interfaces in React and Tailwind, backends in Node.js and SQL, and automations in n8n. I also have a background in graphic design and video editing, and I freelance on the production crew at live events.';

const skills = [
  {
    category: 'Frontend',
    items: ['React.js', 'Next.js', 'Tailwind CSS', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'MongoDB', 'PHP', 'SQL'],
  },
  {
    category: 'Automation',
    items: ['n8n', 'Google Apps Script'],
  },
  {
    category: 'Core & Tools',
    items: ['Java', 'C++', 'Git', 'Postman'],
  },
];

export function About() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading>About Me</SectionHeading>
      <div className="mt-10 grid gap-14 md:grid-cols-[1.3fr_1fr] md:gap-16">
        {/* One statement, set large: it lights up word by word as it is read. */}
        <Prompter
          text={statement}
          className="max-w-[34ch] font-display text-2xl leading-[1.35] font-medium tracking-tight text-balance sm:text-[2rem]"
        />
        <div>
          <h3 className="mb-4 font-display text-2xl font-extrabold tracking-tight md:hidden">
            Technical Skills
          </h3>
          {/* A plain table: the group on the left, what's in it on the right. */}
          <dl className="divide-y border-y">
            {skills.map((group) => (
              <div
                key={group.category}
                className="grid grid-cols-[6.5rem_1fr] gap-4 py-4"
              >
                <dt className="pt-0.5 text-sm text-muted-foreground">
                  {group.category}
                </dt>
                <dd className="leading-relaxed font-medium">
                  {group.items.join(', ')}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
