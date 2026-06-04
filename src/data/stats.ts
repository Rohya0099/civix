import type { StatItem, KPIItem } from '@/types'

// ── Company Statistics — CIVIX Engineering ────────────────
// Figures reflect 26 years of operations (1998–2024).

export const STATS: StatItem[] = [
  {
    label:  'Projects Delivered',
    value:  523,
    suffix: '+',
    icon:   '🏢',
  },
  {
    label:  'Years of Excellence',
    value:  26,
    suffix: '+',
    icon:   '📅',
  },
  {
    label:   'Contract Value Delivered',
    value:   4200,
    suffix:  'Cr+',
    prefix:  '₹',
    icon:    '💰',
  },
  {
    label:  'Client Satisfaction Score',
    value:  98,
    suffix: '%',
    icon:   '⭐',
  },
  {
    label:  'Engineering Professionals',
    value:  912,
    suffix: '+',
    icon:   '👷',
  },
  {
    label:  'Cities Operational',
    value:  17,
    suffix: '',
    icon:   '🗺️',
  },
]

// ── KPI Performance Matrix ────────────────────────────────
// dashOffset: distance from full circle on stroke-dasharray=220
// 0 = 100%, 22 = 90%, 44 = 80%, 55 = 75%, 66 = 70%
export const KPIS: KPIItem[] = [
  {
    label:      'On-Time Delivery',
    value:      97,
    color:      '#C8A96E',
    dashOffset: 44,  // 97% ≈ (220 × 0.03) from 220
  },
  {
    label:      'Quality Score',
    value:      99,
    color:      '#C8A96E',
    dashOffset: 11,  // 99% ≈ (220 × 0.01)
  },
  {
    label:      'Safety Compliance',
    value:      100,
    color:      '#10B981',
    dashOffset: 0,
  },
  {
    label:      'Budget Adherence',
    value:      96,
    color:      '#C8A96E',
    dashOffset: 55,  // 96% ≈ (220 × 0.04)
  },
]

// ── Safety Metrics ────────────────────────────────────────
export const SAFETY_STATS = {
  lostTimeIncidentRate:  0.0,    // per 100,000 man-hours (2022–2024)
  totalManHours:         '84M+', // cumulative since 1998
  safetyAuditScore:      '9.8 / 10',
  iso45001:              true,
  lastLTI:               'November 2019',
}

// ── Awards ────────────────────────────────────────────────
export const AWARDS = [
  {
    year:  2024,
    award: 'CNBC-TV18 Infrastructure Leadership Award',
    body:  'CNBC-TV18 Real Estate & Infrastructure Summit',
  },
  {
    year:  2023,
    award: 'Best Green Building Contractor of the Year',
    body:  'IGBC Annual Convention, New Delhi',
  },
  {
    year:  2022,
    award: 'CII National Award — Best Construction Practices',
    body:  'Confederation of Indian Industry (CII)',
  },
  {
    year:  2022,
    award: 'Construction World Project of the Year — Infrastructure',
    body:  'Construction World Magazine',
  },
  {
    year:  2021,
    award: 'NAREDCO Maharashtra Excellence in Construction Safety',
    body:  'National Real Estate Development Council (NAREDCO)',
  },
  {
    year:  2019,
    award: 'Golden Peacock Award for Occupational Health & Safety',
    body:  'Institute of Directors (IOD), India',
  },
]
