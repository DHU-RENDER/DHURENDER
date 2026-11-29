export const WHATSAPP_NUMBER = "919211894191";
export const SUPPORT_WHATSAPP_NUMBER = "919718687145";

const DEFAULT_MESSAGE =
  "Hi DHURANDER! I want to create my gaming ID. Please share the next steps.";

const SUPPORT_MESSAGE = "Hi DHURANDER! I need help from customer support.";

export function waLink(message = DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function supportLink(message = SUPPORT_MESSAGE) {
  return `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function gameMessage(game) {
  return `Hi DHURANDER! I want to get my ID for ${game}. Please share the details.`;
}
