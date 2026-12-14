import {
  IconBrandDiscord,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
  IconMail,
} from '@tabler/icons-react';

// Public booking page (e.g. a Google Calendar appointment schedule). The
// "Book a meeting" button appears once this is filled in.
export const bookingUrl: string = '';

export const email = 'pabelicojohnmark@gmail.com';

export const socials = [
  { name: 'Email', href: `mailto:${email}`, Icon: IconMail },
  { name: 'GitHub', href: 'https://github.com/mxrkedz', Icon: IconBrandGithub },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/john-mark-pabelico/',
    Icon: IconBrandLinkedin,
  },
  { name: 'X', href: 'https://x.com/mxrkedz', Icon: IconBrandX },
  {
    name: 'Discord',
    href: 'https://discord.com/users/274468525056458753',
    Icon: IconBrandDiscord,
  },
];
