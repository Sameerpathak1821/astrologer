// Pandit ji's WhatsApp number in international format, digits only.
export const PANDIT_WHATSAPP = '918013149084';

// Builds a wa.me click-to-chat link with the consultation request pre-filled.
// The message is sent from the customer's own WhatsApp, so no paid API is needed.
export function consultLink({ name, phone, email, service }) {
  const lines = [
    'Namaste Panditji, I would like a consultation.',
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    email ? `Email: ${email}` : null,
    `Interested in: ${service}`,
    '',
    'Sent from your website.'
  ].filter(Boolean);
  return `https://wa.me/${PANDIT_WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`;
}
