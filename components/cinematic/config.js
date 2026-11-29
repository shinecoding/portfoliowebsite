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
    duration: 30.96,
  },

  // Scroll → film time. t:[from,to]; from === to is a HOLD (film pauses).
  // h = how many viewport heights of scrolling the segment takes.
  // mh = mobile override. A thumb flick covers several screens, so the
  // walk needs more scroll or she rushes the camera.
  // After building YOUR film, run `./film/build_film.sh frames`, look at the
  // frames and replace these seconds. Open the site with ?debug to see t live.
  segments: [
    { t: [0, 4.5], h: 1.6 },            // turns around to face the camera
    { t: [4.5, 4.5], h: 1.0, id: 'intro' },
    { t: [4.5, 8.8], h: 1.6, mh: 6 },   // walks in → medium close-up
    { t: [8.8, 8.8], h: 1.2, id: 'about' },
    { t: [8.8, 17.45], h: 2.6 },        // pulls back, sits, desk slides in
    { t: [17.45, 17.45], h: 2.0, id: 'work' },
    { t: [17.45, 25.25], h: 1.8 },        // stands up, walks to the left of the desk
    { t: [25.25, 25.25], h: 1.4, id: 'skills' },
    { t: [25.25, 26.65], h: 0.6 },
    { t: [26.65, 26.65], h: 1.2, id: 'resume' },
    { t: [26.65, 28.65], h: 0.6 },        // raises a hand
    { t: [28.65, 28.65], h: 1.0, id: 'contact' }, // waves
  ],

  // When each section is visible (film seconds). fade = fade length in seconds.
  windows: {
    intro: [2.6, 6.0],
    about: [7.8, 9.6],
    work: [16.05, 21.05],
    skills: [22.05, 26.05],
    resume: [26.15, 27.85],
    contact: [28.05, 99],
  },
  fade: 0.5,
  resumeDrop: [26.2, 26.65],

  // Desktop: shift the whole film sideways (vw) over film time.
  shiftX: [
    { t: 0, x: 22 }, { t: 6, x: 22 }, { t: 9.6, x: 20 },
    { t: 10.95, x: 0 }, { t: 15.95, x: -14 }, { t: 40, x: -14 },
  ],
  // Mobile: which horizontal point of the film (0–1) stays centred on screen.
  mobileFocus: [{ t: 0, f: 0.5 }, { t: 20.95, f: 0.5 }, { t: 24.45, f: 0.41 }, { t: 40, f: 0.41 }],
};

export default CONFIG;
