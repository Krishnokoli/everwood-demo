/** Site-wide facts. Every value here is sourced from content/pages/site-global.md or is a logged placeholder. */
export const site = {
  name: 'Everwood Custom Contracting',
  shortName: 'Everwood',
  phoneDisplay: '519-216-1578',
  phoneHref: 'tel:+15192161578',
  // Placeholder: no public email on the current site. Logged in OPEN_QUESTIONS.md
  emailPlaceholder: '[Email: confirm with owner]',
  instagram: 'https://www.instagram.com/everwoodcc/',
  facebook: 'https://www.facebook.com/everwoodcustomcontracting/',
  base: 'Grand Valley, Dufferin County, Ontario',
};

export const nav = [
  { label: 'Work', path: 'work/' },
  { label: 'Services', path: 'services/' },
  { label: 'Process', path: 'process/' },
  { label: 'About', path: 'about/' },
  { label: 'Journal', path: 'journal/' },
];

export const startPath = 'start/';

/** Towns from the current Contact page, grouped by region as set in the brief. */
export const regions = [
  { name: 'Home base', towns: ['Grand Valley', 'Orangeville'] },
  { name: 'Wellington and Guelph', towns: ['Fergus', 'Erin', 'Guelph'] },
  { name: 'GTA West', towns: ['Brampton'] },
  { name: 'Muskoka and cottage country', towns: ['Muskoka', 'Port Carling', 'Parry Sound'] },
];
