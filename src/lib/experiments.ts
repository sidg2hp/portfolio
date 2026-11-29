export interface SearchDocument {
  id: string;
  text: string;
}
export interface SearchHit {
  id: string;
  score: number;
  terms: string[];
}
export const tokenize = (text: string): string[] =>
  text.toLowerCase().match(/[a-z0-9]+(?:\+\+|#)?/g) ?? [];
/** Okapi BM25, k1=1.2, b=.75. Scores are ranking signals, not confidence. */
export function rankBM25(
  query: string,
  documents: SearchDocument[],
): SearchHit[] {
  const terms = [...new Set(tokenize(query))];
  if (!terms.length || !documents.length) return [];
  const tokens = documents.map((document) => tokenize(document.text));
  const average =
    tokens.reduce((sum, words) => sum + words.length, 0) / documents.length ||
    1;
  return documents
    .map((document, index) => {
      const words = tokens[index];
      const matched: string[] = [];
      let score = 0;
      for (const term of terms) {
        const frequency = words.filter((word) => word === term).length;
        if (!frequency) continue;
        matched.push(term);
        const documentFrequency = tokens.filter((items) =>
          items.includes(term),
        ).length;
        const idf = Math.log(
          1 +
            (documents.length - documentFrequency + 0.5) /
              (documentFrequency + 0.5),
        );
        score +=
          (idf * frequency * 2.2) /
          (frequency + 1.2 * (0.25 + (0.75 * words.length) / average));
      }
      return { id: document.id, score, terms: matched };
    })
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
}
export interface OptimizationPoint {
  x: number;
  y: number;
  loss: number;
}
export const objective = (x: number, y: number) => 0.5 * x * x + 2 * y * y;
/** Exact gradient descent on a two-parameter anisotropic quadratic. */
export function optimizationTrajectory(
  rate: number,
  count = 24,
): OptimizationPoint[] {
  if (!Number.isFinite(rate) || rate <= 0 || rate > 1)
    throw new RangeError("Learning rate must be in (0, 1].");
  if (!Number.isInteger(count) || count < 0 || count > 100)
    throw new RangeError("Use 0–100 steps.");
  let x = 2.4,
    y = 1.65;
  const points = [{ x, y, loss: objective(x, y) }];
  for (let step = 0; step < count; step++) {
    x -= rate * x;
    y -= rate * 4 * y;
    points.push({ x, y, loss: objective(x, y) });
  }
  return points;
}
