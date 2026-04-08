export function isValidEmail(value) {
  return /\S+@\S+\.\S+/.test(value || "");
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
