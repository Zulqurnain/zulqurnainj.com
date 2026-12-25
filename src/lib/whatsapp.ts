/** A WhatsApp chat with a first message already written. */
export const whatsapp = (message: string) =>
  `https://wa.me/628217201641?text=${encodeURIComponent(message)}`;
