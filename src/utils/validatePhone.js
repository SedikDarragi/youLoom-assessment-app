const KENYAN_PHONE_PATTERN = /^\+254\d{9}$/

export function validatePhone(phone) {
  const value = phone.trim()

  if (!value) {
    return 'Phone number is required.'
  }

  if (!KENYAN_PHONE_PATTERN.test(value)) {
    return 'Enter a valid number starting with +254, for example +254712345678.'
  }

  return ''
}
