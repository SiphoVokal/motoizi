// Turns 349900 into "R 349 900"
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0,
  }).format(amount);
}

// Turns 62000 into "62 000 km"
export function formatMileage(km: number): string {
  return `${new Intl.NumberFormat("en-ZA").format(km)} km`;
}

// "0825550101" becomes "+27825550101" (needed for tel: and WhatsApp links)
export function toInternationalPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("0") ? `+27${digits.slice(1)}` : `+${digits}`;
}

// "0825550101" becomes "082 555 0101"
export function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
}

// A link that opens WhatsApp with a message already typed
export function toWhatsAppLink(phone: string, message: string): string {
  const number = toInternationalPhone(phone).replace("+", "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
