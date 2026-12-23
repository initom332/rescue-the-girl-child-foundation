export type Program = {
  slug: string;
  name: string;
  seed: number;
  src: string;
  summary: string;
  description: string;
  impact: string;
};

export const programs: Program[] = [
  {
    slug: "food-medical-supplies",
    name: "Food & Medical Supplies",
    seed: 0,
    src: "/images/beneficiary-3.jpg",
    summary: "Nutritious meals, medicines and health essentials for girls and families.",
    description:
      "We distribute monthly food packages, hygiene kits and essential medicines, and run mobile health outreach so that no girl misses school or care because her family cannot afford the basics.",
    impact: "5,000+ food and hygiene packages delivered each year.",
  },
  {
    slug: "clean-water-sanitation",
    name: "Clean Water & Sanitation",
    seed: 1,
    src: "/images/story-background.jpg",
    summary: "Safe water points and private sanitation facilities in schools and communities.",
    description:
      "We build and maintain clean water points and private sanitation facilities in partner schools and villages, removing a major barrier that keeps girls home and exposes families to preventable illness.",
    impact: "22 schools and communities equipped with safe water.",
  },
  {
    slug: "educational-support-scholarships",
    name: "Educational Support & Scholarships",
    seed: 2,
    src: "/images/beneficiary-2.jpg",
    summary: "School fees, supplies and scholarships that keep girls learning.",
    description:
      "We cover tuition, uniforms, books and transport for girls at risk of dropping out, and award scholarships to high-achieving girls who want to continue to secondary school and beyond.",
    impact: "3,200+ girls kept in school since 2018.",
  },
  {
    slug: "disaster-relief",
    name: "Disaster Relief",
    seed: 3,
    src: "/images/beneficiary-1.jpg",
    summary: "Emergency shelter, food and protection when crisis strikes.",
    description:
      "When floods, conflict or other emergencies displace families, our response teams deliver emergency shelter, food, clean water and child-protection support, with special attention to the safety of girls.",
    impact: "Rapid response to every emergency in our partner communities.",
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
    program: "Educational Support & Scholarships",
  },
  {
    slug: "blessing",
    name: "Blessing, 19",
    seed: 3,
    src: "/images/beneficiary-2.jpg",
    quote:
      "The food and medicine our family received meant I never had to choose between eating and going to school.",
    summary:
      "Blessing's family received monthly food and medical support through our Food & Medical Supplies program, which kept her healthy and in class.",
    program: "Food & Medical Supplies",
  },
  {
    slug: "faith",
    name: "Faith, 14",
    seed: 0,
    src: "/images/beneficiary-3.jpg",
    quote:
      "The scholarship told me someone believed in me before I believed in myself.",
    summary:
      "Faith received tutoring and a scholarship through our Educational Support program after struggling academically. She has since improved two grade levels.",
    program: "Educational Support & Scholarships",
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
