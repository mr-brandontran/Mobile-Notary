export const SITE = {
  name: 'Fiorini Mobile Notary & Apostille Services',
  shortName: 'Fiorini Mobile Notary',
  tagline: 'PROFESSIONAL. RELIABLE. CONVENIENT.',
  phoneDisplay: '(562) 392-5311',
  phoneHref: 'tel:+15623925311',
  smsHref: 'sms:+15623925311',
  email: 'Fiorininotary@gmail.com',
  emailHref: 'mailto:Fiorininotary@gmail.com',
  web3formsAccessKey: import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY || '974ee67b-7c5e-4425-b3f4-79b406ae3956',
  instagramHandle: '@fiorini_notary',
  instagramHref: 'https://www.instagram.com/fiorini_notary/',
  serviceAreaLabel: 'Los Angeles County and Surrounding Areas',
  hoursLabel: 'By Appointment 7 Days a Week',
  hoursDetail: 'Evenings & weekends available',
  languages: 'English & Español',
};

export interface NavChild {
  label: string;
  href: string;
  description: string;
  ctaKeyword?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Notary Services',
    href: '/notary-services/',
    children: [
      {
        label: 'Mobile Notary in Los Angeles County',
        href: '/notary-services/',
        description: 'Same-day mobile notarization at your home, office, or venue',
      },
      {
        label: 'Living Trust, Estate & Power of Attorney Notary',
        href: '/notary-services/trusts-estates-poa/',
        description: 'Wills, revocable living trusts, POA & healthcare directives',
      },
      {
        label: 'Grant Deed, Quitclaim & Real Estate Notary',
        href: '/notary-services/deeds-real-estate/',
        description: 'Property transfers, interspousal deeds & escrow documents',
      },
      {
        label: 'Hospital, Nursing Home & Senior Facility Notary',
        href: '/notary-services/hospital-senior-signings/',
        description: 'Compassionate bedside notarizations across LA County hospitals',
      },
    ],
  },
  {
    label: 'Apostille Services',
    href: '/apostille-services/',
    children: [
      {
        label: 'Los Angeles County Apostille Overview',
        href: '/apostille-services/',
        description: 'End-to-end California & federal document authentication',
      },
      {
        label: 'California Secretary of State Apostille',
        href: '/apostille-services/california-apostille/',
        description: 'Expedited CA apostille processing for Hague countries',
      },
      {
        label: 'Federal & FBI Background Check Apostille',
        href: '/apostille-services/federal-fbi-apostille/',
        description: 'U.S. Department of State authentication for federal records',
      },
      {
        label: 'Personal Vital Records & Corporate Apostille',
        href: '/apostille-services/personal-business-apostille/',
        description: 'Birth certificates, POAs, diplomas & business filings',
      },
    ],
  },
  {
    label: 'Translation Services',
    href: '/translation-services/',
    children: [
      {
        label: 'Certified Spanish & English Translations',
        href: '/translation-services/',
        description: 'Certified translations accepted by USCIS, courts & agencies',
      },
      {
        label: 'USCIS Birth, Marriage & Diploma Translations',
        href: '/translation-services/vital-records-diplomas/',
        description: 'Certified vital records, transcripts & immigration filings',
      },
      {
        label: 'Certified Legal, Affidavit & Business Translations',
        href: '/translation-services/legal-business-documents/',
        description: 'Contracts, corporate agreements, letters & notarized translations',
      },
    ],
  },
  { label: 'Loan Signing Agent', href: '/loan-signing-agent/' },
  { label: 'Life Insurance', href: '/life-insurance/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export interface ServiceSummary {
  slug: string;
  title: string;
  shortTitle: string;
  href: string;
  icon: 'notary' | 'apostille' | 'translation' | 'loan';
  summary: string;
  ctaLabel: string;
  ctaAriaLabel: string;
  image: string;
  imageAlt: string;
}

export const CORE_SERVICES: ServiceSummary[] = [
  {
    slug: 'notary-services',
    title: 'Mobile Notary Services',
    shortTitle: 'Notary Services',
    href: '/notary-services/',
    icon: 'notary',
    summary: 'On-demand mobile notary services in Los Angeles County for trusts, powers of attorney, deeds, and hospital signings.',
    ctaLabel: 'Explore Mobile Notary Services',
    ctaAriaLabel: 'Explore Mobile Notary Services in Los Angeles County',
    image: '/images/service-notary.jpg',
    imageAlt: 'Hand pressing a brass notary stamp onto legal documents with a fountain pen',
  },
  {
    slug: 'apostille-services',
    title: 'Apostille Services',
    shortTitle: 'Apostille Services',
    href: '/apostille-services/',
    icon: 'apostille',
    summary: 'Expedited California Secretary of State and federal U.S. Department of State apostille authentication from start to finish.',
    ctaLabel: 'Explore California & Federal Apostilles',
    ctaAriaLabel: 'Explore California and Federal Apostille Services',
    image: '/images/service-apostille.jpg',
    imageAlt: 'State of California Apostille certificate with gold embossed seal and fountain pen',
  },
  {
    slug: 'translation-services',
    title: 'Certified Translation Services',
    shortTitle: 'Translation Services',
    href: '/translation-services/',
    icon: 'translation',
    summary: 'USCIS-accepted certified English and Spanish translations for vital records, diplomas, legal filings, and contracts.',
    ctaLabel: 'Explore Certified Translations',
    ctaAriaLabel: 'Explore USCIS Certified Spanish and English Translation Services',
    image: '/images/service-translation.jpg',
    imageAlt: 'Certified bilingual English and Spanish translation document with black and gold pen',
  },
  {
    slug: 'loan-signing-agent',
    title: 'Loan Signing Agent',
    shortTitle: 'Loan Signing Agent',
    href: '/loan-signing-agent/',
    icon: 'loan',
    summary: 'NNA-certified mobile loan signing agent for purchase loans, refinances, HELOCs, reverse mortgages, and seller packages.',
    ctaLabel: 'Explore Loan Signing Services',
    ctaAriaLabel: 'Explore NNA Certified Loan Signing Agent Services',
    image: '/images/service-loan-signing.jpg',
    imageAlt: 'Real estate mortgage closing documents with fountain pen',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    icon: 'pin' as const,
    title: 'Mobile Service',
    subtitle: 'We come to your home, office, or hospital.',
  },
  {
    icon: 'clock' as const,
    title: 'Flexible Appointments',
    subtitle: 'Same-day, evenings & weekends available.',
  },
  {
    icon: 'chat' as const,
    title: 'Bilingual Service',
    subtitle: 'Fluent English & Español.',
  },
  {
    icon: 'shield' as const,
    title: 'Professional & Reliable',
    subtitle: 'Commissioned, bonded & E&O insured.',
  },
];

export const CREDENTIALS_STRIP = [
  { label: 'CA Commissioned', detail: 'State-authorized California Notary Public' },
  { label: 'NNA Certified', detail: 'Background-screened Loan Signing Agent' },
  { label: 'Bonded & Insured', detail: 'Surety bond & E&O insurance coverage' },
  { label: 'Bilingual Support', detail: 'Fluent English & Español appointments' },
  { label: '7-Day Dispatch', detail: 'Home, escrow, office, or hospital visits' },
];

export interface CityArea {
  name: string;
  slug: string;
  featured: boolean;
  countyRegion: string;
  nearbyLandmarks: string;
  zipCodes: string;
}

export const SERVICE_AREAS: CityArea[] = [
  {
    name: 'Paramount',
    slug: 'paramount',
    featured: true,
    countyRegion: 'Gateway Cities / Southeast LA County',
    nearbyLandmarks: 'Paramount Park, Civic Center, and surrounding neighborhoods along the 105 & 710 corridors',
    zipCodes: '90723',
  },
  {
    name: 'Bellflower',
    slug: 'bellflower',
    featured: true,
    countyRegion: 'Gateway Cities / Southeast LA County',
    nearbyLandmarks: 'Bellflower Boulevard corridor, Kaiser Permanente Bellflower, and surrounding residential neighborhoods',
    zipCodes: '90706, 90707',
  },
  {
    name: 'Downey',
    slug: 'downey',
    featured: true,
    countyRegion: 'Gateway Cities / Southeast LA County',
    nearbyLandmarks: 'PIH Health Downey Hospital, Downey Landing, Stonewood Center, and local escrow offices',
    zipCodes: '90240, 90241, 90242',
  },
  {
    name: 'Carson',
    slug: 'carson',
    featured: true,
    countyRegion: 'South Bay / Harbor Region',
    nearbyLandmarks: 'CSU Dominguez Hills, SouthBay Pavilion, and Carson commercial & logistics hubs',
    zipCodes: '90745, 90746, 90747',
  },
  {
    name: 'Long Beach',
    slug: 'long-beach',
    featured: true,
    countyRegion: 'South Bay / Coastal LA County',
    nearbyLandmarks: 'Downtown Long Beach, Bixby Knolls, Belmont Shore, MemorialCare Long Beach Medical Center, and Port offices',
    zipCodes: '90802–90815',
  },
  {
    name: 'Compton',
    slug: 'compton',
    featured: true,
    countyRegion: 'Gateway Cities / South LA County',
    nearbyLandmarks: 'Compton Courthouse, Compton College, and surrounding residential & commercial districts',
    zipCodes: '90220, 90221, 90222',
  },
  {
    name: 'Hawaiian Gardens',
    slug: 'hawaiian-gardens',
    featured: true,
    countyRegion: 'Southeast LA County',
    nearbyLandmarks: 'Carson Street corridor, Gardens Casino district, and nearby Lakewood/Cypress borders',
    zipCodes: '90716',
  },
  {
    name: 'West Covina',
    slug: 'west-covina',
    featured: true,
    countyRegion: 'San Gabriel Valley',
    nearbyLandmarks: 'Queen of the Valley Hospital, Plaza West Covina, and San Gabriel Valley business centers',
    zipCodes: '91790, 91791, 91792',
  },
  {
    name: 'Lakewood',
    slug: 'lakewood',
    featured: false,
    countyRegion: 'Gateway Cities',
    nearbyLandmarks: 'Lakewood Center, Lakewood Regional Medical Center, and surrounding family neighborhoods',
    zipCodes: '90712, 90713, 90715',
  },
  {
    name: 'Norwalk',
    slug: 'norwalk',
    featured: false,
    countyRegion: 'Gateway Cities',
    nearbyLandmarks: 'Norwalk Courthouse, LA County Registrar-Recorder/County Clerk headquarters, and Civic Center',
    zipCodes: '90650',
  },
  {
    name: 'Cerritos',
    slug: 'cerritos',
    featured: false,
    countyRegion: 'Gateway Cities',
    nearbyLandmarks: 'Cerritos Towne Center, Los Cerritos Center, and surrounding residential & corporate offices',
    zipCodes: '90703',
  },
  {
    name: 'Whittier',
    slug: 'whittier',
    featured: false,
    countyRegion: 'Gateway Cities / SGV Border',
    nearbyLandmarks: 'PIH Health Whittier Hospital, Uptown Whittier, and Friendly Hills',
    zipCodes: '90601–90606',
  },
];

export const TESTIMONIALS = [
  {
    quote: 'Excellent service! Very professional, on time and made the process so easy.',
    author: 'Maria R.',
    service: 'Mobile Notary',
  },
  {
    quote: 'Handled our California apostille and certified Spanish translation without a single delay. Clear communication from start to finish.',
    author: 'Carlos M.',
    service: 'Apostille & Translation',
  },
  {
    quote: 'Punctual, patient, and thorough with our refinance loan package. Everything was signed and returned cleanly on the first pass.',
    author: 'Elena G.',
    service: 'Loan Signing Agent',
  },
];

export const HOME_FAQS = [
  {
    question: 'What do I need to bring to a mobile notary appointment in Los Angeles County?',
    answer: 'Every signer must be physically present and provide a current, unexpired government-issued photo ID (such as a California driver’s license, state ID, U.S. passport, or qualifying foreign passport) along with the complete, unsigned documents.',
  },
  {
    question: 'How far in advance should I schedule a mobile notary or loan signing?',
    answer: 'Same-day and next-day appointments are often available across Los Angeles County, including evenings and weekends. Call or text (562) 392-5311 for the fastest mobile dispatch.',
  },
  {
    question: 'Can you come to hospitals, senior living facilities, or workplaces?',
    answer: 'Yes. We regularly travel to homes, corporate offices, hospitals, rehabilitation centers, and assisted living facilities throughout Los Angeles County, provided the signer is alert, willing, and able to communicate directly with the notary.',
  },
  {
    question: 'How does the California Secretary of State and federal apostille process work?',
    answer: 'We inspect your documents for notarization or certified copy eligibility, submit directly to the California Secretary of State (or U.S. Department of State for federal records like FBI background checks), and coordinate secure return delivery.',
  },
  {
    question: 'Are your Spanish-to-English certified translations accepted by USCIS and courts?',
    answer: 'Yes. Every certified translation includes a signed Certificate of Translation Accuracy formatted for USCIS immigration applications, courts, consulates, universities, and vital records offices.',
  },
  {
    question: 'Do you offer bilingual notary and translation services in Spanish?',
    answer: 'Yes—Fiorini Mobile Notary provides fluent bilingual service in English and Español so every signer understands their closing, estate, or immigration paperwork clearly.',
  },
];
