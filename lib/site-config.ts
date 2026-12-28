export const siteConfig = {
  name: "Rescue The Girl Child Foundation",
  // Home page hero layout: "glass" (full photo + frosted text card) or "split" (text left, photos right)
  heroStyle: "glass" as "glass" | "split",
  // Campaigns / Events: set to true to bring back the /events page, its nav links and the home section
  showCampaigns: false,
  // Formspree form ID for the Contact page form (the part after /f/ in the endpoint URL)
  formspreeId: "xkjbkqda",
  tagline: "Save Her Today. Empower Her for Tomorrow.",
  whatsappNumber: "0803 378 5739",
  whatsappLink: "https://wa.me/2348033785739",
  whatsapp2Number: "0803 391 3142",              // how it appears on the site
  whatsapp2Link: "https://wa.me/234803 391 3142",  // the chat link
  phone: "0803 378 5739", // shown on the site
  phoneTel: "+2348033785739", // used for tap-to-call links
  phone2: "0803 391 3142",        // second number as shown on the site
  phone2Tel: "+234 803 391 3142" ,
  email: "rescuethegirlchildfoundation@gmail.com",
  donateEmail: "rescuethegirlchildfoundation@gmail.com",
  address: " Dadin Kowa,New Abuja, Jos, Plateau State",
  mapsQuery: "Precious+Academy+Dadin+Kowa+Jos+Plateau+State+Nigeria",
  social: {
    instagram: "https://instagram.com/rescuethegirlchild",
    facebook: "https://facebook.com/rescuethegirlchild",
    twitter: "https://twitter.com/rescuegirlchild",
    linkedin: "https://linkedin.com/company/rescuethegirlchild",
  },
};

export function whatsappLink(message: string) {
  const base = siteConfig.whatsappLink;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject: string, body?: string) {
  const params = new URLSearchParams({ subject, ...(body ? { body } : {}) });
  return `mailto:${siteConfig.email}?${params.toString()}`;
}
