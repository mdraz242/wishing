/**
 * Approved normalized variations for the special recipient (first-name based,
 * plus full-name combinations).
 */
const SPECIAL_VISITOR_VARIANTS = [
  'vansi',
  'vanshi',
  'vansii',
  'vanshii',
  'vanshee',
  'vansee',
  'vansy',
  'vanshy',
  'vnshi',
  'vnsi',
]

const APPROVED_NORMALIZED_NAMES = new Set([
  ...SPECIAL_VISITOR_VARIANTS,
  'vansinainal',
  'vanshinainal',
  'vansin',
  'vanshin',
])

/**
 * Known close friends (first-name only; last names are ignored) with
 * common spelling variations and phonetic equivalents.
 */
const CLOSE_FRIENDS = [
  {
    canonical: 'Mayur',
    variants: [
      'mayur',
      'mayure',
      'mayurr',
      'mayoor',
      'mayura',
      'myur',
      'mayuur',
      'maiur',
    ],
    maxDistance: 1,
  },
  {
    canonical: 'Udipta',
    variants: [
      'udipta',
      'udiptaa',
      'udipto',
      'udita',
      'udeepta',
      'udipt',
      'udiptha',
      'udepta',
      'uditpa',
    ],
    maxDistance: 2,
  },
  {
    canonical: 'Aarti',
    variants: [
      'aarti',
      'arti',
      'aarati',
      'arati',
      'aartee',
      'artee',
      'aarthi',
      'arthi',
      'aartii',
      'artii',
      'aarty',
      'arty',
    ],
    maxDistance: 1,
  },
  {
    canonical: 'Anamika',
    variants: [
      'anamika',
      'anamica',
      'anaamika',
      'anameeka',
      'anamikaa',
      'anamka',
      'anamikaah',
      'annamika',
      'anamikha',
    ],
    maxDistance: 2,
  },
  {
    canonical: 'Divya',
    variants: [
      'divya',
      'divyaa',
      'divia',
      'diviya',
      'dhivya',
      'divyah',
      'divy',
      'diwya',
      'divyea',
    ],
    maxDistance: 1,
  },
  {
    canonical: 'Ansul',
    variants: [
      'ansul',
      'anshul',
      'ansool',
      'anshool',
      'ansulll',
      'anshulll',
      'ansull',
      'anshull',
      'anshulya',
    ],
    maxDistance: 1,
  },
]

function levenshtein(a, b) {
  const m = a.length
  const n = b.length
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0))

  for (let i = 0; i <= m; i++) dp[i][0] = i
  for (let j = 0; j <= n; j++) dp[0][j] = j

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost,
      )
    }
  }
  return dp[m][n]
}

/**
 * Normalizes a visitor's name input for playful matching:
 * 1. Convert input to lowercase
 * 2. Trim leading and trailing spaces
 * 3. Remove unnecessary spaces and punctuation
 * 4. Match strictly against the approved list
 */
export function normalizeVisitorName(rawInput) {
  if (typeof rawInput !== 'string') return ''

  return rawInput
    .toLowerCase()
    .trim()
    .normalize('NFKD')
    .replace(/[^a-z0-9]/g, '')
}

function extractFirstName(rawInput) {
  if (typeof rawInput !== 'string') return ''

  return (
    rawInput
      .toLowerCase()
      .trim()
      .normalize('NFKD')
      .replace(/^[^a-z]+/, '')
      .split(/[\s._-]+/)[0]
      ?.replace(/[^a-z]/g, '') ?? ''
  )
}

/**
 * Returns true if the input matches the special person's first name
 * (ignoring any last name) or an approved variation/close spelling.
 */
export function isSpecialVisitor(rawInput) {
  const normalized = normalizeVisitorName(rawInput)
  if (!normalized) return false
  if (APPROVED_NORMALIZED_NAMES.has(normalized)) return true

  const firstToken = extractFirstName(rawInput)
  if (!firstToken || firstToken.length < 4) return false
  if (APPROVED_NORMALIZED_NAMES.has(firstToken)) return true

  if (firstToken[0] !== 'v') return false
  return SPECIAL_VISITOR_VARIANTS.some(
    (variant) => levenshtein(firstToken, variant) <= 1,
  )
}

/**
 * Extracts the first name (ignoring any last name) and matches against
 * the 6 close friends with spelling-variation tolerance.
 * Returns the canonical friend name or null.
 */
export function matchCloseFriend(rawInput) {
  const firstToken = extractFirstName(rawInput)
  if (!firstToken || firstToken.length < 3) return null

  // 1. Exact variant match
  for (const friend of CLOSE_FRIENDS) {
    if (friend.variants.includes(firstToken)) {
      return friend.canonical
    }
  }

  // 2. Close spelling / typo match (must share first letter to avoid false positives)
  for (const friend of CLOSE_FRIENDS) {
    const base = friend.canonical.toLowerCase()
    if (firstToken[0] !== base[0]) continue
    if (levenshtein(firstToken, base) <= friend.maxDistance) {
      return friend.canonical
    }
    if (friend.variants.some((variant) => levenshtein(firstToken, variant) <= 1)) {
      return friend.canonical
    }
  }

  return null
}
