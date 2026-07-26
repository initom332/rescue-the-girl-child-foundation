export const siteConfig = {
  name: "Rescue The Girl Child Foundation",
  tagline: "Save Her Today. Empower Her for Tomorrow.",
  whatsappNumber: "+1 555 010 2030", // TODO: replace with official number
  whatsappLink: "https://wa.me/15550102030",
  phone: "+1 (555) 010-2030",
  email: "hello@rescuethegirlchild.org",
  donateEmail: "give@rescuethegirlchild.org",
  address: "12 Hope Avenue, Lagos, Nigeria",
  mapsQuery: "12+Hope+Avenue+Lagos+Nigeria",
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
