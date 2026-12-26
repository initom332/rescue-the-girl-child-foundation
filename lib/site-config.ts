export const siteConfig = {
  name: "Rescue The Girl Child Foundation",
  // Home page hero layout: "glass" (full photo + frosted text card) or "split" (text left, photos right)
  heroStyle: "glass" as "glass" | "split",
  tagline: "Save Her Today. Empower Her for Tomorrow.",
  whatsappNumber: "0803 378 5739",
  whatsappLink: "https://wa.me/2348033785739",
  phone: "0803 378 5739", // shown on the site
  phoneTel: "0803 391 3142", // used for tap-to-call links
  phone2: "0803 391 3142",        // second number as shown on the site
  phone2Tel: "+2348033913142",    // same number in international format, no spaces
  
  email: "rescuethegirlchildfoundation@gmail.com",
  address: "Precious Academy,New Abuja, Dadin Kowa, Jos, Plateau State",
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
