export function isValidEmail(value) {
  return /\S+@\S+\.\S+/.test(value || "");
}

export function sanitizeDigits(value, maxLength) {
  const digits = String(value || "").replace(/\D/g, "");
  if (!Number.isFinite(Number(maxLength)) || maxLength <= 0) {
    return digits;
  }
  return digits.slice(0, maxLength);
}

export function normalizePhoneInput(value) {
  return sanitizeDigits(value, 10);
}

export function normalizePincodeInput(value) {
  return sanitizeDigits(value, 6);
}

export function isValidPhone10(value) {
  return /^\d{10}$/.test(value || "");
}

export function isValidPincode6(value) {
  return /^\d{6}$/.test(value || "");
}

export function isNonEmpty(value) {
  return Boolean((value || "").trim());
}
