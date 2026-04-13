/**
 * CareerForge Pro — ATS Utilities
 * Keyword extraction, resume text flattening, and ATS score calculation.
 * Week 2: plug in the real NLP/embedding model here.
 */

// ─── FLATTEN RESUME TO PLAIN TEXT ────────────────────────────────────────────
export function flattenResumeToText(resume) {
  const lines = [];
  const { personal, summary, experience, education, skills, certifications } = resume;

  lines.push(personal.name, personal.title, personal.email, personal.location);
  if (summary) lines.push(summary);

  experience.forEach(exp => {
    lines.push(exp.role, exp.company);
    exp.bullets.forEach(b => lines.push(b));
  });

  education.forEach(edu => {
    lines.push(`${edu.degree} ${edu.field}`, edu.institution);
  });

  lines.push(...(skills.technical || []));
  lines.push(...(skills.soft || []));
  lines.push(...(skills.languages || []));

  certifications.forEach(c => lines.push(c.name, c.issuer));

  return lines.join(' ').toLowerCase();
}

// ─── EXTRACT KEYWORDS FROM JD ────────────────────────────────────────────────
/**
 * Naive but functional keyword extractor.
 * Groups keywords by estimated importance tier based on frequency + position.
 * Week 2: replace with LLM-powered semantic extraction.
 */
export function extractKeywordsFromJD(jdText) {
  // Known important keyword categories
  const techKeywords = [
    'python','javascript','typescript','react','node','java','go','rust','c++',
    'docker','kubernetes','aws','gcp','azure','terraform','redis','postgresql',
    'mysql','mongodb','graphql','rest','microservices','kafka','rabbitmq',
    'nginx','linux','ci/cd','git','agile','scrum','devops','machine learning',
    'sql','nosql','spark','hadoop',
  ];

  const softKeywords = [
    'leadership','communication','agile','scrum','teamwork','mentoring',
    'problem solving','analytical','cross-functional','collaboration',
  ];

  const text = jdText.toLowerCase();
  const words = text.split(/\W+/);

  // Count occurrences
  const freq = {};
  words.forEach(w => { freq[w] = (freq[w] || 0) + 1; });

  // Identify matched tech keywords
  const high = techKeywords
    .filter(kw => text.includes(kw) && (freq[kw] >= 2 || text.indexOf(kw) < 300))
    .map(kw => capitalise(kw))
    .slice(0, 6);

  const med = techKeywords
    .filter(kw => text.includes(kw) && !high.map(h => h.toLowerCase()).includes(kw))
    .map(kw => capitalise(kw))
    .slice(0, 5);

  const low = softKeywords
    .filter(kw => text.includes(kw))
    .map(kw => capitalise(kw))
    .slice(0, 4);

  return { high, med, low };
}

// ─── CALCULATE ATS SCORE ──────────────────────────────────────────────────────
export function calculateAtsScore(keywords, matchedKeywords) {
  const all = [...keywords.high, ...keywords.med, ...keywords.low];
  if (!all.length) return 0;

  const matched = matchedKeywords.filter(m =>
    all.some(kw => kw.toLowerCase() === m.toLowerCase())
  );

  const keywordMatch = Math.round((matched.length / all.length) * 100);
  const formatScore  = 80; // static in Week 1, dynamic in Week 2
  const readability  = 91; // static in Week 1, dynamic in Week 2

  // Weighted ATS score
  const score = Math.round(keywordMatch * 0.6 + formatScore * 0.25 + readability * 0.15);

  return {
    score,
    breakdown: { keywordMatch, formatScore, readability },
  };
}

// ─── FIND MATCHED KEYWORDS ───────────────────────────────────────────────────
export function findMatchedKeywords(keywords, resumeText) {
  const all = [...keywords.high, ...keywords.med, ...keywords.low];
  return all.filter(kw => resumeText.includes(kw.toLowerCase()));
}

// ─── HIGHLIGHT KEYWORDS IN TEXT ──────────────────────────────────────────────
export function highlightKeywords(text, keywords) {
  if (!keywords.length) return text;
  const escaped = keywords.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`\\b(${escaped.join('|')})\\b`, 'gi');
  return text.replace(regex, match => `<mark class="kw-highlight">${match}</mark>`);
}

// ─── UTIL ─────────────────────────────────────────────────────────────────────
function capitalise(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
