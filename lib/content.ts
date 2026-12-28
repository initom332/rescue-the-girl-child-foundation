import { IMAGES } from "./images";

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
    src: IMAGES.programs["food-medical-supplies"],
    summary: "Nutritious meals, medicines and health essentials for girls and families.",
    description:
      "We distribute monthly food packages, hygiene kits and essential medicines, and run mobile health outreach so that no girl misses school or care because her family cannot afford the basics.",
    impact: "1420+ food and hygiene packages delivered each year.",
  },
  {
    slug: "clean-water-sanitation",
    name: "Clean Water & Sanitation",
    seed: 1,
    src: IMAGES.programs["clean-water-sanitation"],
    summary: "Safe water points and private sanitation facilities in schools and communities.",
    description:
      "We build and maintain clean water points and private sanitation facilities in partner schools and villages, removing a major barrier that keeps girls home and exposes families to preventable illness.",
    impact: "17 and communities and counting.",
  },
  {
    slug: "educational-support-scholarships",
    name: "Educational Support & Scholarships",
    seed: 2,
    src: IMAGES.programs["educational-support-scholarships"],
    summary: "School fees, supplies and scholarships that keep girls learning.",
    description:
      "We cover tuition, uniforms, books and transport for girls at risk of dropping out, and award scholarships to high-achieving girls who want to continue to secondary school and beyond.",
    impact: "27+ girls kept in school since 2025.",
  },
  {
    slug: "disaster-relief",
    name: "Disaster Relief",
    seed: 3,
    src: IMAGES.programs["disaster-relief"],
    summary: "Emergency shelter, food and protection when crisis strikes.",
    description:
      "When conflict or other emergencies displace families, our response teams deliver emergency shelter, food, clean water and child-protection support, with special attention to the safety of girls.",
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
    name: "Amara, 10",
    seed: 2,
    src: IMAGES.stories.amara,
    quote:
      "I used to think school wasn't for girls like me. Now I'm top of my class and I want to become a doctor.",
    summary:
      "Amara was withdrawn from school to help support her family. Through our Education program, she returned to class and has not missed a term since.",
    program: "Educational Support & Scholarships",
  },
  {
    slug: "blessing",
    name: "Blessing, 14",
    seed: 3,
    src: IMAGES.stories.blessing,
    quote:
      "The food and medicine our family received meant I never had to choose between eating and going to school.",
    summary:
      "Blessing's family received monthly food and medical support through our Food & Medical Supplies program, which kept her healthy and in class.",
    program: "Food & Medical Supplies",
  },
  {
    slug: "faith",
    name: "Faith, 15",
    seed: 0,
    src: IMAGES.stories.faith,
    quote:
      "The scholarship told me someone believed in me before I believed in myself.",
    summary:
      "Faith received tutoring and a scholarship through our Educational Support program after struggling academically. She has since improved two grade levels.",
    program: "Educational Support & Scholarships",
  },
  {
    slug: "community-well",
    name: "bassa Community",
    seed: 1,
    src: IMAGES.stories"community-well",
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
    slug: "back-to-school-drive-2027",
    title: "Back-to-School Supplies Drive",
    seed: 0,
    date: "September 12, 2027",
    location: "Dadin Kowa Community Hall, Jos",
    description:
      "Join us as we distribute school supplies and uniforms to 107 girls ahead of the new academic term.",
    type: "upcoming",
  },
  {
    slug: "girls-health-fair-2027",
    title: "Girls' Health & Wellness Fair",
    seed: 1,
    date: "October 3, 2027",
    location: "Ijesa Primary Health Centre",
    description:
      "Free health screenings, nutrition counseling and reproductive health education for girls and their guardians.",
    type: "upcoming",
  },
  {
    slug: "gala-dinner-2027",
    title: "Rescue The Girl Child Annual Gala",
    seed: 2,
    date: "November 21, 2027",
    location: "Jos, Plateau State (venue to be announced)",
    description:
      "An evening of storytelling, performances and fundraising to support our 2027 programs.",
    type: "upcoming",
  },
  {
    slug: "vocational-showcase-2027",
    title: "Vocational Skills Showcase",
    seed: 4,
    date: "August 2027",
    location: "Dadin Kowa Community Hall, Jos",
    description:
      "Graduates of our tailoring and digital skills cohorts displayed their work to local buyers and press.",
    type: "past",
  },
];
