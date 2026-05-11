/**
 * PHI (Protected Health Information) detection.
 * 
 * Detects common patterns that indicate patient-identifying information.
 * This is a best-effort screen — not a guarantee of PHI removal.
 */

interface PHIDetectionResult {
  detected: boolean
  hints: string[]
}

// Patterns that likely indicate PHI
const PHI_PATTERNS: Array<{ pattern: RegExp; hint: string }> = [
  // Names after common prefixes
  { pattern: /\b(?:mr\.|mrs\.|ms\.|patient)\s+[A-Z][a-z]+ [A-Z]/i, hint: 'Possible patient name detected. Use "the patient" instead.' },
  // Dates of birth
  { pattern: /\b(?:dob|date of birth|born)\s*[:=]?\s*\d{1,2}[\/-]\d{1,2}[\/-]\d{2,4}/i, hint: 'Date of birth detected. Remove this.' },
  { pattern: /\b\d{1,2}[\/-]\d{1,2}[\/-]\d{4}\b/, hint: 'Possible date of birth detected. Remove dates with years.' },
  // SSN
  { pattern: /\b\d{3}-\d{2}-\d{4}\b/, hint: 'Possible SSN detected.' },
  // MRN patterns
  { pattern: /\b(?:mrn|medical record|patient id)\s*[:=]?\s*\d{4,}/i, hint: 'Possible MRN detected. Remove patient IDs.' },
  // Phone numbers
  { pattern: /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/, hint: 'Possible phone number detected.' },
  // Email addresses
  { pattern: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/, hint: 'Email address detected. Remove patient emails.' },
  // Addresses (rough)
  { pattern: /\d+\s+[A-Z][a-z]+\s+(?:street|st|avenue|ave|road|rd|boulevard|blvd|drive|dr|lane|ln|court|ct)/i, hint: 'Possible address detected. Remove patient addresses.' },
]

export function detectPHI (text: string): PHIDetectionResult {
  const hints: string[] = []

  for (const { pattern, hint } of PHI_PATTERNS) {
    if (pattern.test(text)) {
      hints.push(hint)
    }
  }

  return {
    detected: hints.length > 0,
    hints
  }
}
