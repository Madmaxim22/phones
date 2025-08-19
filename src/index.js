export function normalizePhoneNumber(phone) {
  // Удаляем все, кроме цифр и знака '+'
  const cleaned = phone.replace(/[^\d+]/g, '');

  if(cleaned.length === 0) return null;

  if (cleaned.startsWith('+')) {
    if (cleaned.length === 12 && cleaned.startsWith('+7')) {
      return cleaned;
    } else if(cleaned.length === 12 && cleaned.startsWith('+8')) {
      const numberBody = cleaned.slice(2);
      return '+7' + numberBody;
    } else {
      // Другой международный номер — оставляем как есть
      return cleaned;
    }
  } else {
    // Без '+'
    if (cleaned.startsWith('8')) {
      // Российский номер, заменяем '8' на '+7'
      const numberBody = cleaned.slice(1);
      return '+7' + numberBody;
    } else {
      // Не начинающийся с '8' — возможно международный, без '+'
      return '+' + cleaned;
    }
  }
}
