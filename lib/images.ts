/**
 * Central image registry — every image path used by the site (except the
 * gallery, which scans its folders automatically) is listed here.
 * To swap a picture: replace the file in public/images/... keeping the same
 * name, or change the path below. See public/images/README.md.
 */
export const IMAGES = {
  logo: "/images/brand/logo.png",

  // Hero slider on the home page (rotates in this order)
  hero: [
    "/images/backgrounds/hero/slide-1.jpg",
    "/images/backgrounds/hero/slide-2.jpg",
    "/images/backgrounds/hero/slide-3.jpg",
  ],

  // Large section backgrounds
  aboutStory: "/images/backgrounds/sections/about-story.jpg",
  donationSuccess: "/images/backgrounds/sections/donation-success.jpg",

  // Card images
  homeIntro: "/images/cards/pages/home-intro.jpg",
  donate: "/images/cards/pages/donate.jpg",
  programs: {
    "food-medical-supplies": "/images/cards/programs/food-medical-supplies.jpg",
    "clean-water-sanitation": "/images/cards/programs/clean-water-sanitation.jpg",
    "educational-support-scholarships": "/images/cards/programs/educational-support-scholarships.jpg",
    "disaster-relief": "/images/cards/programs/disaster-relief.jpg",
  },
  stories: {
    amara: "/images/cards/stories/amara.jpg",
    blessing: "/images/cards/stories/blessing.jpg",
    faith: "/images/cards/stories/faith.jpg",
  },

  // Portraits (not currently shown on any page)
  people: {
    founder: "/images/people/founder.jpg",
    coFounder: "/images/people/co-founder.jpg",
  },
} as const;
