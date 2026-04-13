// Client-side ATS utilities (fallback when not using AI endpoint)

export const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2,7)}`;

export function flattenResumeToText(resume) {
  const parts = [];
  const { personal, summary, experience, education, skills, certifications } = resume;
  parts.push(personal.name, personal.title, personal.email, personal.location, summary);
  experience.forEach(e => { parts.push(e.role, e.company); e.bullets.forEach(b => parts.push(b)); });
  education.forEach(e => parts.push(`${e.degree} ${e.field}`, e.institution));
  parts.push(...(skills.technical||[]), ...(skills.soft||[]), ...(skills.languages||[]));
  certifications.forEach(c => parts.push(c.name));
  return parts.join(' ').toLowerCase();
}

export function highlightKeywords(text, keywords) {
  if (!text || !keywords?.length) return text;
  const escaped = keywords.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`\\b(${escaped.join('|')})\\b`, 'gi');
  return text.replace(regex, m => `<mark class="kw-highlight">${m}</mark>`);
}

export function calculateAtsScore(keywords, matchedKeywords) {
  const all = [...(keywords.high||[]), ...(keywords.med||[]), ...(keywords.low||[])];
  if (!all.length) return { score: 0, breakdown: { keywordMatch:0, formatScore:80, readability:85 } };
  const matched = matchedKeywords.filter(m => all.some(k => k.toLowerCase() === m.toLowerCase()));
  const keywordMatch = Math.round((matched.length / all.length) * 100);
  const score = Math.round(keywordMatch * 0.6 + 80 * 0.25 + 85 * 0.15);
  return { score, breakdown: { keywordMatch, formatScore: 80, readability: 85 } };
}

export function scoreColor(score) {
  if (score >= 80) return 'var(--score-high)';
  if (score >= 60) return 'var(--score-med)';
  return 'var(--score-low)';
}
