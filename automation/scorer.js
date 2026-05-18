/**
 * Match Scorer
 * 
 * Calculates a match score for a given job description based on predefined rules.
 */

const SCORING_RULES = [
  { keyword: 'react', points: 15 },
  { keyword: 'next.js', points: 15 },
  { keyword: 'nextjs', points: 15 },
  { keyword: 'typescript', points: 10 },
  { keyword: 'node.js', points: 10 },
  { keyword: 'nodejs', points: 10 },
  { keyword: 'fresher', points: 20 },
  { keyword: 'entry-level', points: 20 },
  { keyword: 'entry level', points: 20 },
];

const REJECTION_RULES = [
  'senior',
  'lead',
  'principal',
  'java-only', // Note: This might be hard to match literally, but we'll try
  '5+ years',
  '5 years',
  '6+ years',
  '7+ years',
  '10+ years'
];

/**
 * Parses the job title and description and returns a score object.
 * @param {string} title - Job Title
 * @param {string} description - Job Description
 * @returns {{ score: number, rejected: boolean, reason?: string }}
 */
function calculateMatchScore(title, description) {
  const fullText = `${title} ${description}`.toLowerCase();
  
  // 1. Check for rejection criteria
  for (const reject of REJECTION_RULES) {
    if (fullText.includes(reject)) {
      return { score: 0, rejected: true, reason: `Found rejection keyword: "${reject}"` };
    }
  }

  // 2. Calculate match score
  let score = 0;
  const appliedKeywords = new Set(); // Prevent double counting aliases

  for (const rule of SCORING_RULES) {
    if (fullText.includes(rule.keyword)) {
      // Group aliases logically (e.g. next.js and nextjs)
      let canonical = rule.keyword;
      if (canonical === 'nextjs') canonical = 'next.js';
      if (canonical === 'nodejs') canonical = 'node.js';
      if (canonical === 'entry-level' || canonical === 'entry level') canonical = 'fresher';

      if (!appliedKeywords.has(canonical)) {
        score += rule.points;
        appliedKeywords.add(canonical);
      }
    }
  }

  // Cap score at 100 for display purposes
  const finalScore = Math.min(score, 100);

  return { score: finalScore, rejected: false };
}

module.exports = { calculateMatchScore };
