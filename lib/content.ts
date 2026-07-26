export type Program = {
  slug: string;
  name: string;
  seed: number;
  summary: string;
  description: string;
  impact: string;
};

export const programs: Program[] = [
  {
    slug: "education",
    name: "Education",
    seed: 0,
    summary: "Tuition, supplies, and mentorship to keep girls learning.",
    description:
      "We cover school fees, uniforms, books and transportation for girls at risk of dropping out, paired with after-school tutoring and mentorship circles led by women role models.",
    impact: "3,200+ girls kept in school since 2018.",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    seed: 1,
    summary: "Medical checkups, nutrition, and reproductive health education.",
    description:
      "Mobile health clinics and partnerships with local hospitals give girls access to checkups, vaccinations, nutrition support and confidential reproductive health education.",
    impact: "18 health outreach clinics run each year.",
  },
  {
    slug: "protection-services",
    name: "Protection Services",
    seed: 2,
    summary: "Safe shelter, counseling, and rescue response for girls at risk.",
    description:
      "Our protection team responds to reports of abuse, trafficking and child marriage, offering emergency shelter, trauma counseling and legal advocacy in partnership with local authorities.",
    impact: "640 girls placed in safe care since inception.",
  },
  {
    slug: "economic-empowerment",
    name: "Economic Empowerment",
    seed: 3,
    summary: "Vocational training and micro-grants for young women.",
    description:
      "Older girls and young mothers learn tailoring, digital skills and small business management, then receive seed grants and ongoing coaching to launch sustainable income.",
    impact: "410 women-led micro-businesses launched.",
  },
  {
    slug: "mentorship",
    name: "Mentorship Programs",
    seed: 4,
    summary: "One-on-one guidance from trained women mentors.",
    description:
      "Every girl in our care is paired with a trained mentor who meets with her regularly, tracks her progress, and helps her navigate school, family and personal challenges.",
    impact: "900+ active mentor-mentee pairs.",
  },
  {
    slug: "daily-essentials",
    name: "Daily Essentials Support",
    seed: 0,
    summary: "Food, hygiene kits, and clothing for families in crisis.",
    description:
      "We distribute monthly food packages, sanitary kits and clothing to families who cannot otherwise meet a girl's basic needs, reducing the pressure that leads to early dropout or marriage.",
    impact: "5,000+ hygiene kits distributed annually.",
  },
  {
    slug: "clean-water-sanitation",
    name: "Clean Water & Sanitation",
    seed: 1,
    summary: "Safe water access and sanitation facilities in schools.",
    description:
      "We build and maintain clean water points and private sanitation facilities in partner schools, removing a major barrier that keeps girls home during menstruation.",
    impact: "22 schools equipped with water & sanitation facilities.",
  },
];

export type Story = {
  slug: string;
  name: string;
  seed: number;
  src?: string;
  quote: string;
  summary: string;
  program: string;
};

export const stories: Story[] = [
  {
    slug: "amara",
    name: "Amara, 16",
    seed: 2,
    src: "/images/beneficiary-1.jpg",
    quote:
      "I used to think school wasn't for girls like me. Now I'm top of my class and I want to become a doctor.",
    summary:
      "Amara was withdrawn from school to help support her family. Through our Education program, she returned to class and has not missed a term since.",
    program: "Education",
  },
  {
    slug: "blessing",
    name: "Blessing, 19",
    seed: 3,
    src: "/images/beneficiary-2.jpg",
    quote:
      "The grant I received let me open my own tailoring shop. I now train two other girls in my community.",
    summary:
      "After completing vocational training, Blessing received a micro-grant through our Economic Empowerment program and now employs two apprentices.",
    program: "Economic Empowerment",
  },
  {
    slug: "faith",
    name: "Faith, 14",
    seed: 0,
    src: "/images/beneficiary-3.jpg",
    quote:
      "My mentor believed in me before I believed in myself. She still calls to check on my grades.",
    summary:
      "Faith was matched with a mentor through our Mentorship program after struggling academically. She has since improved two grade levels.",
    program: "Mentorship",
  },
  {
    slug: "community-well",
    name: "Ijesa Community",
    seed: 1,
    quote:
      "Girls used to miss a week of school every month. Since the new water point, attendance has never been higher.",
    summary:
      "A new clean water and sanitation facility built at Ijesa Girls' School has cut monthly absenteeism among older girls by more than half.",
    program: "Clean Water & Sanitation",
  },
];

export type EventItem = {
  slug: string;
  title: string;
  seed: number;
  date: string;
  location: string;
  description: string;
  type: "upcoming" | "past";
};

export const events: EventItem[] = [
  {
    slug: "back-to-school-drive-2026",
    title: "Back-to-School Supplies Drive",
    seed: 0,
    date: "September 12, 2026",
    location: "Lagos Community Hall",
    description:
      "Join us as we distribute school supplies and uniforms to 500 girls ahead of the new academic term.",
    type: "upcoming",
  },
  {
    slug: "girls-health-fair-2026",
    title: "Girls' Health & Wellness Fair",
    seed: 1,
    date: "October 3, 2026",
    location: "Ijesa Primary Health Centre",
    description:
      "Free health screenings, nutrition counseling and reproductive health education for girls and their guardians.",
    type: "upcoming",
  },
  {
    slug: "gala-dinner-2026",
    title: "Rescue The Girl Child Annual Gala",
    seed: 2,
    date: "November 21, 2026",
    location: "Eko Convention Centre",
    description:
      "An evening of storytelling, performances and fundraising to support our 2027 programs.",
    type: "upcoming",
  },
  {
    slug: "mentor-graduation-2025",
    title: "Mentorship Program Graduation",
    seed: 3,
    date: "December 2025",
    location: "Foundation Headquarters",
    description:
      "We celebrated 180 girls who completed a full year of one-on-one mentorship.",
    type: "past",
  },
  {
    slug: "vocational-showcase-2025",
    title: "Vocational Skills Showcase",
    seed: 4,
    date: "August 2025",
    location: "Lagos Community Hall",
    description:
      "Graduates of our tailoring and digital skills cohorts displayed their work to local buyers and press.",
    type: "past",
  },
];

export type GalleryImage = {
  id: string;
  category: "Education" | "Outreach" | "Community" | "Healthcare" | "Campaigns";
  label: string;
  seed: number;
  src?: string;
};

export const gallery: GalleryImage[] = [
  { id: "g1", category: "Education", label: "Girls studying together in a classroom", seed: 0 },
  {
    id: "g2",
    category: "Education",
    label: "Two children from a partner community sharing a quiet moment",
    seed: 1,
    src: "/images/beneficiary-1.jpg",
  },
  { id: "g3", category: "Outreach", label: "Volunteers distributing school supplies", seed: 2 },
  {
    id: "g4",
    category: "Outreach",
    label: "Children celebrating during a community outreach day",
    seed: 3,
    src: "/images/hero-2.jpg",
  },
  {
    id: "g5",
    category: "Community",
    label: "Girls cheering together in their neighbourhood",
    seed: 4,
    src: "/images/beneficiary-2.jpg",
  },
  {
    id: "g6",
    category: "Community",
    label: "Boys from a partner community sharing a playful moment",
    seed: 0,
    src: "/images/hero-3.jpg",
  },
  {
    id: "g7",
    category: "Healthcare",
    label: "A caregiver checking in on a young child",
    seed: 1,
    src: "/images/beneficiary-3.jpg",
  },
  { id: "g8", category: "Healthcare", label: "Mobile clinic set up in a village square", seed: 2 },
  { id: "g9", category: "Campaigns", label: "Volunteers wearing foundation t-shirts at a rally", seed: 3 },
  { id: "g10", category: "Campaigns", label: "Annual gala guests celebrating fundraising results", seed: 4 },
  {
    id: "g11",
    category: "Education",
    label: "A girl blowing bubbles and playing freely outdoors",
    seed: 2,
    src: "/images/story-background.jpg",
  },
  { id: "g12", category: "Healthcare", label: "Hygiene kits ready for distribution", seed: 3 },
];
