// Replaces em dashes with commas, so text reads cleanly.
// Number ranges like 2024–2026 are left alone.
export function noDashes(s, atStart = true) {
  if (!s || !s.includes('—')) return s;
  let t = s
    .replace(/^\s*—\s*/, atStart ? '' : ', ')
    .replace(/\s*—\s*$/, (m) => (m.trim() === m ? ', ' : ', '))
    .replace(/\s*—\s*/g, ', ')
    .replace(/,\s*([,.;:!?)])/g, '$1')
    .replace(/\(\s*,\s*/g, '(');
  return t;
}

// For whole strings (titles, summaries): no dangling comma at the end.
export const noDashesFull = (s) => (s ? noDashes(s).replace(/,\s*$/, '') : s);
