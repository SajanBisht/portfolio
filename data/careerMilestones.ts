export interface Offer {
  id: string;
  company: string;
  role: string;
  year: string;
  type: string;
  description: string;
  accent: string;
}

export const careerOffers: Offer[] = [
  {
    id: 'tcs-prime',
    company: 'TCS Prime',
    role: 'Software Engineer',
    year: '2026',
    type: 'Offer Received',
    description: 'Selected for TCS Prime — a premium hiring track reserved for top engineering talent. Offers early exposure to high-impact enterprise projects and a fast-tracked career path.',
    accent: 'cyan',
  },
  {
    id: 'infosys-dse',
    company: 'Infosys',
    role: 'Digital Specialist Engineer',
    year: '2026',
    type: 'Offer Received',
    description: 'Selected for Infosys Digital Specialist Engineer role through competitive on-campus placement. Focus on digital transformation projects and emerging technologies.',
    accent: 'amber',
  },
];
