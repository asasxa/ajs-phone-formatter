export function formatPhone(phone) {
  const cleaned = phone.replace(/[^\d+]/g, '');

  if (cleaned.startsWith('8')) {
    return '+7' + cleaned.substring(1);
  }

  if (cleaned.startsWith('+')) {
    return cleaned;
  }

  return '+' + cleaned;
}