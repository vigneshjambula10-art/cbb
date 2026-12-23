export interface NavLink {
  id: string;
  label: string;
}

export interface SimpleItem {
  title: string;
  text: string;
}

export interface FunnelStage {
  id: string;
  title: string;
  line: string;
  items: string[];
}

export type PlateKind =
  | 'market-research'
  | 'orm'
  | 'graphic-design'
  | 'seo'
  | 'social-media';

export interface SpecialisedService {
  id: string;
  title: string;
  blurb: string;
  image?: string;
  alt?: string;
  plate?: PlateKind;
  items: string[];
}

export interface OfficeLocation {
  id: string;
  city: string;
  country: string;
  address: string;
}

export const WHATSAPP_DISPLAY = '+91 90527 20999';
export const WHATSAPP_NUMBER = '919052720999';

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const SITE_IMAGES = {
  hero: '/src/assets/images/hero_cinema_gold_1797952413941.jpg',
  aboutStudio: '/src/assets/images/about_studio_1797947840501.jpg',
  aboutDetail: '/src/assets/images/about_detail_1797947840751.jpg',
  localGrowth: '/src/assets/images/service_local_growth_1797947842918.jpg',
  cro: '/src/assets/images/service_cro_1797947844258.jpg',
  marketResearch: '/src/assets/images/service_market_research_1797948842518.jpg',
  orm: '/src/assets/images/service_orm_1797948844815.jpg',
  graphicDesign: '/src/assets/images/service_graphic_design_1797948842914.jpg',
  seo: '/src/assets/images/service_seo_1797948842538.jpg',
  socialMedia: '/src/assets/images/service_social_media_1797948843602.jpg',
  reels: '/src/assets/images/service_video_reels_1797947843874.jpg',
};

export const NAV_LINKS: NavLink[] = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About Us'},
  {id: 'why-us', label: 'Why Us'},
  {id: 'services', label: 'Services'},
];

export const MARQUEE_WORDS = ['Strategy', 'Content', 'SEO', 'Ads', 'Conversions'];

export const ABOUT_PRINCIPLES: SimpleItem[] = [
  {
    title: 'Visibility',
    text: 'Get seen by the people who are already looking for what you do.',
  },
  {
    title: 'Customers',
    text: 'Turn that attention into enquiries, bookings and sales.',
  },
  {
    title: 'Growth',
    text: 'Measure it, improve it, and keep it going month after month.',
  },
];

export const MISSION_VISION: SimpleItem[] = [
  {
    title: 'Mission',
    text: 'To make world-class digital marketing, global technology, and innovative business solutions accessible to businesses of all sizes, helping them strengthen their brands, attract customers, and achieve measurable growth.',
  },
  {
    title: 'Vision',
    text: 'To become a globally trusted digital marketing and technology partner, bridging global innovation with local business needs and empowering businesses worldwide to compete, grow, and succeed.',
  },
];

export const WHY_US_REASONS: SimpleItem[] = [
  {
    title: 'Tailored strategies',
    text: 'Plans built around your business, never a template.',
  },
  {
    title: 'End-to-end solutions',
    text: 'Strategy, creative, media and analytics under one roof.',
  },
  {
    title: 'Data-driven decisions',
    text: 'Every move measured and improved.',
  },
  {
    title: 'Creative craft',
    text: 'Design and motion work that stands out.',
  },
  {
    title: 'Transparent reporting',
    text: 'Clear numbers and honest updates.',
  },
  {
    title: 'Long-term partnership',
    text: 'We grow when you grow.',
  },
];

export const GROWTH_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export const GROWTH_ENQUIRIES = [22, 19, 24, 21, 23, 20, 31, 44, 52, 67, 79, 92];

export const FUNNEL_STAGES: FunnelStage[] = [
  {
    id: 'strategy',
    title: 'Strategy & Foundation',
    line: 'Know the market before spending a rupee.',
    items: [
      'Market research, competitor and audience analysis',
      'Brand positioning, messaging and goal setting (KPIs)',
      'Website design, development and UX/CRO',
    ],
  },
  {
    id: 'traffic',
    title: 'Traffic & Visibility',
    line: 'Be found by the people already looking.',
    items: [
      'SEO (on-page, off-page, technical, local)',
      'Paid ads: Google Ads, Meta, LinkedIn, YouTube, programmatic',
      'Social media marketing and community management',
      'Influencer and affiliate marketing',
    ],
  },
  {
    id: 'content',
    title: 'Content & Engagement',
    line: 'Give them a reason to stay.',
    items: [
      'Content marketing (blogs, video, infographics, ebooks)',
      'Email and SMS marketing',
      'Marketing automation and drip campaigns',
      'Copywriting and creative design',
    ],
  },
  {
    id: 'conversion',
    title: 'Conversion & Retention',
    line: 'Turn attention into customers, then keep them.',
    items: [
      'Landing page optimization and A/B testing',
      'Lead generation and nurturing',
      'CRM setup and integration',
      'Loyalty and remarketing campaigns',
    ],
  },
  {
    id: 'reputation',
    title: 'Reputation & Growth',
    line: 'Earn the trust that compounds.',
    items: [
      'Online reputation management and reviews',
      'PR and brand mentions',
      'App store optimization (ASO), if relevant',
      'E-commerce and marketplace marketing',
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics & Optimization',
    line: 'Measure everything. Scale what works.',
    items: [
      'Tracking setup (GA4, tag management, pixels)',
      'Reporting dashboards and attribution',
      'Ongoing performance optimization and scaling',
    ],
  },
];

export const SPECIALISED_SERVICES: SpecialisedService[] = [
  {
    id: 'local-growth',
    title: 'Local Business Growth',
    blurb: 'Own your neighbourhood before you chase the world.',
    image: SITE_IMAGES.localGrowth,
    alt: 'A warmly lit independent storefront and cafe on a quiet urban street at night',
    items: [
      'Google Maps visibility optimization',
      'Local business listing management',
      'Local keyword targeting',
      'Location-based advertising',
      'Hyperlocal marketing campaigns',
      'Local customer acquisition',
      'Store visit campaigns',
      'Local competitor analysis',
      'Customer review generation strategies',
      'Local brand awareness campaigns',
    ],
  },
  {
    id: 'cro',
    title: 'Conversion Rate Optimization',
    blurb: 'More customers from the visitors you already have.',
    image: SITE_IMAGES.cro,
    alt: 'A designer refining minimalist website layout wireframes on a laptop',
    items: [
      'Landing page optimization',
      'Website conversion analysis',
      'User journey analysis',
      'Lead form optimization',
      'CTA optimization',
      'A/B testing',
      'Website usability improvements',
      'Funnel drop-off analysis',
      'Enquiry-to-customer conversion analysis',
      'Conversion tracking implementation',
    ],
  },
  {
    id: 'market-research',
    title: 'Market Research & Competitor Analysis',
    blurb: 'Decisions built on evidence, not guesswork.',
    image: SITE_IMAGES.marketResearch,
    alt: 'Printed market research notes and competitor charts under a focused desk lamp',
    items: [
      'Industry research',
      'Target audience research',
      'Customer behaviour analysis',
      'Competitor benchmarking',
      'Competitor advertising analysis',
      'Market opportunity identification',
      'Pricing and positioning research',
      'Customer acquisition research',
      'Market trend analysis',
      'Business growth recommendations',
    ],
  },
  {
    id: 'orm',
    title: 'Online Reputation Management',
    blurb: 'What people say about you, handled with care.',
    image: SITE_IMAGES.orm,
    alt: 'A boutique cafe owner serving espresso to a smiling customer',
    items: [
      'Online brand reputation monitoring',
      'Google review management',
      'Customer feedback management',
      'Review response strategies',
      'Brand sentiment monitoring',
      'Business listing management',
      'Negative feedback response planning',
      'Customer satisfaction analysis',
      'Brand reputation reporting',
    ],
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    blurb: 'A brand that looks as good as it works.',
    image: SITE_IMAGES.graphicDesign,
    alt: 'Tactile brand identity stationery and swatch fan on a dark slate surface',
    items: [
      'Social media posts, carousels and stories',
      'Logos, brand kits and style guides',
      'Ad creatives and banners',
      'Brochures, flyers and presentations',
      'Website graphics and email templates',
    ],
  },
  {
    id: 'seo',
    title: 'SEO',
    blurb: 'Show up when it matters, and stay there.',
    image: SITE_IMAGES.seo,
    alt: 'A strategist working on a laptop in a shadowed concrete studio at night',
    items: [
      'Keyword research and competitor analysis',
      'On-page optimization (titles, meta tags, content, internal links)',
      'Technical SEO (site speed, mobile, crawl errors, schema)',
      'Off-page SEO (backlinks, guest posts, directory listings)',
      'Local SEO (Google Business Profile, citations, reviews)',
      'Rank tracking and monthly reports',
    ],
  },
  {
    id: 'social-media',
    title: 'Social Media Management',
    blurb: 'Consistent, on-brand, and actually answered.',
    image: SITE_IMAGES.socialMedia,
    alt: 'Creative team hands holding dark smartphones around a studio table',
    items: [
      'Profile setup and optimization',
      'Content calendar and posting schedule',
      'Caption writing and hashtag research',
      'Community management (replies, DMs, comments)',
      'Paid boosting and social ad campaigns',
      'Monthly analytics and reporting',
    ],
  },
  {
    id: 'reels',
    title: 'Reels / Short-Form Video',
    blurb: 'Stop the scroll in the first two seconds.',
    image: SITE_IMAGES.reels,
    alt: 'Behind the scenes of a vertical short-form video shoot with studio lighting',
    items: [
      'Concept and script development',
      'Shooting and editing (Instagram Reels, YouTube Shorts, TikTok)',
      'Trending audio, captions and subtitles',
      'Thumbnails and cover design',
      'Posting strategy and performance tracking',
    ],
  },
];

export const SERVICE_OPTIONS = [
  'Social Media Marketing',
  'Website Development',
  'SEO',
  'Google Ads',
  'Meta Ads',
  'Branding & Creative Design',
  'Video Editing / Content Creation',
  'Complete Digital Marketing',
  'Other',
];

export const BUDGET_OPTIONS = [
  'Below ₹5,000',
  '₹5,000 – ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  'Above ₹1,00,000',
  "Let's Discuss",
];

export const NEXT_STEPS: SimpleItem[] = [
  {title: 'You write', text: 'Fill in the form.'},
  {title: 'WhatsApp opens', text: 'Your enquiry, pre-filled.'},
  {title: 'You press send', text: 'It reaches our team.'},
  {title: 'Discovery call', text: 'We learn your goals.'},
  {title: 'Proposal', text: 'Plan, scope and price.'},
  {title: 'Kick-off', text: 'Work begins.'},
];

export const OFFICES: OfficeLocation[] = [
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    country: 'India',
    address:
      'Plot No.13, H.No.2-48/13, Telecom Nagar, Gachibowli, Hyderabad, Telangana 500032',
  },
  {
    id: 'dallas',
    city: 'Dallas',
    country: 'USA',
    address: '14800 Quorum Dr, Suite 269, Dallas, TX 75254',
  },
  {
    id: 'london',
    city: 'London',
    country: 'UK',
    address: '71-75 Shelton Street, Covent Garden, London, WC2H 9JQ',
  },
];

export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  const headerOffset = id === 'home' ? 0 : window.innerWidth < 640 ? 64 : 72;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset);
  window.scrollTo({top, behavior: 'smooth'});
}
