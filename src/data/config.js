// ---------------------------------------------------------------------------
// Restaurant-level config. Keep all "wiring" here so a future Node.js backend
// can replace these constants with values fetched from an API/env.
// ---------------------------------------------------------------------------

export const RESTAURANT = {
  name: "B&B Pizza",
  tagline: "Badhra's Favorite Pizza",
  // WhatsApp number in international format WITHOUT '+' or spaces.
  // 91 = India country code. Replace XXXXXXXXXX with the real 10-digit number.
  whatsappNumber: "91XXXXXXXXXX",
  currency: "₹",
};
