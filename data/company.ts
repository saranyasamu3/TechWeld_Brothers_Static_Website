// Edit company details here. Every page reads from this one file.
export const company = {
  name: "TechWeld Brothers",
  fullName: "TechWeld Brothers Engineering Work",
  shortName: "TWB",
  tagline: "Built with Precision, Trusted for Strength",
  slogan: "Strong Work. Stronger Future.",
  proprietor: "S. Dharuman",
  phone: "+91 90928 26674",
  phoneRaw: "919092826674", // used for tel: and WhatsApp links (country code, no +)
  email: "techweldbrothers@gmail.com",
  address: {
    line1: "#8/88-C, Sakthy Road",
    line2: "Kurubampalayam, Sarkarsamakulam",
    city: "Coimbatore",
    pincode: "641 107",
    state: "Tamil Nadu",
  },
  // Not printed on the visiting card. Fill it in, or leave empty to hide it.
  gstNumber: "",
  hours: "Mon – Sat, 9:00 AM – 7:00 PM",
  mapUrl: "https://maps.google.com/?q=Kurubampalayam+Sarkarsamakulam+Coimbatore+641107",
  siteUrl: "https://www.techweldbrothers.com", // change to your real domain
};

export const whatsappLink = (text = "Hello TechWeld Brothers, I would like a quotation.") =>
  `https://wa.me/${company.phoneRaw}?text=${encodeURIComponent(text)}`;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/about/", label: "About" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/contact/", label: "Contact" },
];
