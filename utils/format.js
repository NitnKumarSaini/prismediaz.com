export function formatDisplayDate(isoDate) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatPhoneHref(phone) {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

export function formatWhatsappHref(whatsappNumber, message = "Hello Karan Studios, I would like to inquire about photography availability.") {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
