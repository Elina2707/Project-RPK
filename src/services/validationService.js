import { VALIDATION_RULES } from '../constants/validationRules'

export function fetchValidationRules() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(VALIDATION_RULES), 400)
  })
}