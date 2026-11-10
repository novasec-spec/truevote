export const dict = {
  en: {
    nav_home: 'Home', nav_how: 'How to Vote', nav_candidates: 'Candidates', nav_results: 'Results',
    nav_verify: 'Verify', nav_faq: 'FAQ', login: 'Login', register: 'Register to Vote',
    hero_title: 'Your Voice. Verified. Immutable.',
    hero_sub: 'The official national voting platform. Register, verify, and vote securely — from anywhere.',
  },
  sw: {
    nav_home: 'Nyumbani', nav_how: 'Jinsi ya Kupiga Kura', nav_candidates: 'Wagombea', nav_results: 'Matokeo',
    nav_verify: 'Thibitisha', nav_faq: 'Maswali', login: 'Ingia', register: 'Jiandikishe Kupiga Kura',
    hero_title: 'Sauti Yako. Imethibitishwa. Haibadiliki.',
    hero_sub: 'Jukwaa rasmi la kupiga kura la kitaifa. Jiandikishe, thibitisha, na piga kura kwa usalama — kutoka popote.',
  },
} as const

export type Lang = keyof typeof dict
