// ─────────────────────────────────────────────────────────────
//  All text + film timing for the cinematic portfolio.
//  Edit the text inside the quotes; no other code needs to change.
// ─────────────────────────────────────────────────────────────

import PROJECTS from './projects';

const CONFIG = {
  name: { first: 'Christy', last: 'Choi' },
  role: 'Software Engineer',
  status: 'London · Open to new opportunities',

  accent: '#f2a48f', // rose-gold, matches the rim light in the film

  // Link preview (KakaoTalk, iMessage, Slack). image is public/og.jpg.
  siteUrl: 'https://christychoi.vercel.app',
  share: {
    description:
      'London · Open to new opportunities. Backend engineer with 3+ years and an MSc in Computer Science.',
    image: '/og.jpg',
  },

  about: {
    eyebrow: '01 — About',
    title: 'I build products end to end, from the UI to the cloud.',
    body:
      'Versatile software engineer with three years of commercial experience, ' +
      'holding an MSc in Computer Science from Queen Mary University of London. ' +
      'My focus is backend development, along with frontend and cloud infrastructure skills. ' +
      'I love solving complex technical challenges and delivering efficient, high quality solutions on time.',
    stats: [
      { value: '3+', label: 'Years as a software engineer' },
      { value: '4', label: 'Certifications incl. AWS SAA' },
      { value: '1', label: 'Startup founded' },
    ],
  },

  work: {
    eyebrow: '02 — Work',
    projects: PROJECTS, // details: components/cinematic/projects.js
  },

  skills: {
    eyebrow: '03 — Skills',
    title: 'Tools I ship with',
    list: [
      'Java', 'Spring', 'Python', 'Django', 'React', 'React Native', 'TypeScript',
      'JavaScript', 'AWS', 'Docker', 'PostgreSQL', 'Oracle', 'MySQL', 'MongoDB', 'Terraform', 'Jenkins',
    ],
    certTitle: 'Certified',
    // icon: aws | github | medal (see certIcons.js)
    // url: the credential link (Credly etc.). Empty → opens certsPage.
    certsPage: 'https://www.linkedin.com/in/christy-choi-dev/details/certifications/',
    certifications: [
      { name: 'AWS Certified Solutions Architect – Associate', icon: 'aws', url: 'https://www.credly.com/badges/1fbcbd35-788d-4077-8b04-34a3de40f30e/linked_in_profile' },
      { name: 'AWS Certified Cloud Practitioner', icon: 'aws', url: 'https://www.credly.com/badges/dd9803d2-ee91-4e01-8bb2-1968c2504205/linked_in_profile' },
      { name: 'GitHub Foundations', icon: 'github', url: 'https://www.credly.com/badges/f9848c5f-733b-4b2d-87c6-3b98fd8d1288/linked_in_profile' },
      { name: 'Engineer Information Processing', icon: 'medal', url: 'https://www.linkedin.com/in/christy-choi-dev/details/certifications/' },
    ],
  },

  resume: {
    eyebrow: '04 — Résumé',
    experience: [
      { title: 'SnapQuest', meta: 'Software Engineer · Apr 2026 – Present' },
      { title: 'WareValley', meta: 'Software Engineer · Mar – Sep 2024' },
      { title: 'OrangeShine', meta: 'Software Engineer · Aug – Dec 2023' },
      { title: 'Ugly Stone', meta: 'Software Engineer · Jan 2022 – Jun 2023' },
      { title: 'InterMD', meta: 'Software Engineer · May – Dec 2021' },
    ],
    education: [
      { title: 'MSc Computer Science', meta: 'Queen Mary University of London · Distinction' },
    ],
    file: '/cv.pdf',
  },

  contact: {
    eyebrow: '05 — Contact',
    title: ["Let's", 'talk.'],
    email: 'christychoi.dev@gmail.com',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/christy-choi-dev/' },
      { label: 'GitHub', href: 'https://github.com/shinecoding' },
      { label: 'Blog', href: 'https://christychoi.hashnode.dev' },
    ],
  },

  // ── FILM ─────────────────────────────────────────────────────
  // Put the encoded films in public/media/. If they are missing the page
  // runs in "still mode" using stillImage, with the same scroll timeline.
  film: {
    desktop: '/media/film.mp4',
    mobile: '/media/film_mobile.mp4',
    poster: '/media/poster.jpg',
    stillImage: '/me.webp',
    duration: 48.04,
  },

  // Scroll → film time. t:[from,to]; from === to is a HOLD (film pauses).
  // h = how many viewport heights of scrolling the segment takes.
  // mh = mobile override. A thumb flick covers several screens, so the
  // walk needs more scroll or she rushes the camera.
  // Timed to AI_Portfolio_full.mp4 (one continuous film, not the joined clips).
  // Open the site with ?debug to see t live.
  segments: [
    { t: [0, 8.2], h: 2.5 },             // turns around and holds, facing the camera
    { t: [8.2, 8.5], h: 0.35, id: 'intro' },
    { t: [8.5, 16.4], h: 3.0, mh: 12 },  // walks in → close-up
    { t: [16.4, 16.8], h: 0.45, id: 'about' },
    { t: [16.8, 31.2], h: 3.4 },         // pulls back, sits, desk slides in, types
    { t: [31.2, 32.2], h: 0.75, id: 'work' },
    { t: [32.2, 37.6], h: 1.7 },         // stands up, walks to the left of the desk
    { t: [37.6, 38.1], h: 0.5, id: 'skills' },
    { t: [38.1, 40.2], h: 0.55 },
    { t: [40.2, 40.65], h: 0.45, id: 'resume' },
    { t: [40.65, 42.2], h: 0.5 },        // raises a hand
    { t: [42.2, 46.0], h: 0.75, id: 'contact' }, // wave plays through
  ],

  // When each section is visible (film seconds). fade = fade length in seconds.
  windows: {
    intro: [5.2, 9.2],
    about: [15.2, 17.4],
    work: [27.4, 34.0],
    skills: [34.4, 40.2],
    resume: [39.8, 41.3],
    contact: [41.4, 99],
  },
  fade: 0.5,
  resumeDrop: [40.25, 40.7],

  // Desktop: shift the film (vw) so she stays clear of the text.
  // She stays near the middle of the frame until she walks to the left of
  // the desk around 36s, so the later shift eases back instead of pushing
  // her off the left edge.
  shiftX: [
    { t: 0, x: 22 }, { t: 9.0, x: 22 }, { t: 16.6, x: 20 },
    { t: 19.5, x: 0 }, { t: 27.2, x: -10 }, { t: 33.5, x: -10 },
    { t: 37.6, x: 0 }, { t: 41.5, x: -6 }, { t: 48.04, x: -6 },
  ],
  // Mobile: which point of the frame (0–1) stays in the centre of the phone.
  // Follows her. She only steps left of centre while standing up.
  mobileFocus: [
    { t: 0, f: 0.5 }, { t: 33.0, f: 0.5 }, { t: 36.0, f: 0.45 },
    { t: 39.5, f: 0.49 }, { t: 48.04, f: 0.49 },
  ],
};

export default CONFIG;
