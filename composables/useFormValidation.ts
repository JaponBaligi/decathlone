export interface FieldRule {
  required?: boolean
  email?: boolean
  minLength?: number
  phone?: boolean
}

export function useFormValidation() {
  function validateField(value: string, rule: FieldRule, label: string): string {
    const trimmed = value.trim()
    if (rule.required && !trimmed) return `${label} zorunludur.`
    if (rule.email && trimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Geçerli bir e-posta girin.'
    }
    if (rule.minLength && trimmed.length < rule.minLength) {
      return `${label} en az ${rule.minLength} karakter olmalı.`
    }
    if (rule.phone && trimmed && !/^0?5\d{9}$/.test(trimmed.replace(/\s/g, ''))) {
      return 'Geçerli bir telefon girin.'
    }
    return ''
  }

  return { validateField }
}
