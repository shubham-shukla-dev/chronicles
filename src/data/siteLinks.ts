export const SECTION_ICON_PATHS = {
  overview:
    'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5Z',
  projects:
    'M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9ZM7 9.5l2.5 2.5L7 14.5M12 14.5h5',
  hobbies: 'm3 18 5.5-8 4 5.5 3.5-4.5L21 18H3Z',
  education:
    'M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5Zm3.5 2.2v4.6c0 1.4 2.7 2.7 6 2.7s6-1.3 6-2.7v-4.6',
  achievements:
    'M8 4h8v5a4 4 0 0 1-8 0V4Zm-4 2h4v3a4 4 0 0 1-4-3Zm12 0h4a4 4 0 0 1-4 3V6ZM12 13v4m-3.5 3h7',
  skills:
    'M16 18l6-6-6-6M8 6l-6 6 6 6M14.5 4l-5 16',
  contact:
    'M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm0 2 8 5 8-5',
} as const;

export const CONTACT_DETAILS = {
  email: 'shubh.tan.shukla.2002@gmail.com',
  resumeFile: 'Shubham_Shukla_Resume.pdf',
  location: 'Noida, India (Hybrid)',
  preferredWorkStyle: 'Fully Remote / Hybrid',
  role: 'Software Engineer · Incoming Senior SWE (Jan 2027)',
} as const;

export const SOCIAL_PROFILES = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/shubham-shukla-dev',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/shukla-shubh',
  },
  {
    id: 'codeforces',
    label: 'Codeforces',
    href: 'https://codeforces.com/profile/Avyukt',
  },
  {
    id: 'gfg',
    label: 'GFG',
    href: 'https://www.geeksforgeeks.org/profile/shubham_shukla?tab=activity',
  },
] as const;
