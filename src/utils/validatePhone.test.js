import { validatePhone } from './validatePhone.js'

describe('validatePhone', () => {
  test('returns an error when the phone number is empty', () => {
    expect(validatePhone('')).toBe('Phone number is required.')
  })

  test('returns an error when the number does not start with +254', () => {
    expect(validatePhone('712345678')).toMatch(/starting with \+254/)
  })

  test('returns no error for a valid Kenyan phone number', () => {
    expect(validatePhone('+254712345678')).toBe('')
  })
})
