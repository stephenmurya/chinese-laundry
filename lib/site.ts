export const business = {
  name: "Chinese Laundry",
  fullName: "Chinese Laundry & Drycleaning",
  tagline: "Impeccable Clean, Timeless Care",
  address: "17 Ajibulu Street, Oja Busstop, Mafoluku Oshodi, Lagos",
  phoneDisplay: "0803 232 6125",
  phoneHref: "tel:+2348032326125",
  whatsappNumber: "2348032326125",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=17+Ajibulu+Street,+Oja+Busstop,+Mafoluku+Oshodi,+Lagos",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=17%20Ajibulu%20Street%2C%20Oja%20Busstop%2C%20Mafoluku%20Oshodi%2C%20Lagos&output=embed",
} as const;

export const businessDescription =
  "Professional dry cleaning and laundry service in Mafoluku Oshodi, Lagos, offering premium garment care, pressing, shirt finishing, bedding cleaning, and household textile care.";

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const serviceOptions = [
  "Premium Dry Cleaning",
  "Laundry Services",
  "Expert Pressing",
  "Delicate & Special Fabrics",
  "Shirt Finishing",
  "Bedding & Household Items",
] as const;

export const defaultWhatsAppMessage =
  "I would like to enquire about your laundry and dry cleaning services.";

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const directWhatsAppHref = buildWhatsAppUrl(
  "Hello Chinese Laundry, I would like to enquire about your services.",
);
