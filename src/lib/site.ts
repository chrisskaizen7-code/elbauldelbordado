// Business details shown across the site. Change them here only.
export const site = {
  name: "El Baúl Del Bordado",
  slogan: "Bordados de Cartago que visten historia.",
  promise:
    "Llevamos a Popayán bordados auténticos de Cartago para vestir con elegancia y cariño a toda la familia en sus momentos más especiales.",
  // TODO: replace with the real WhatsApp number (country code 57 + number, digits only).
  whatsappNumber: "573000000000",
  facebookUrl: "https://www.facebook.com/p/El-Baul-Del-Bordado-100057223159058/?locale=es_LA",
  city: "Popayán, Cauca",
  addressNote: "Escríbenos y con gusto te compartimos la dirección exacta.",
  hours: "Lun a sáb: 9 a. m. – 6 p. m.",
} as const;

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
