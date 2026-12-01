import type { Measure } from "./model.ts";

/** Characters that must not begin a line (Chinese line-breaking rules, simplified). */
const NO_LINE_START = new Set("，。、！？；：）》」』】〉…—,.!?;:)]}%·");

/** Latin words and numbers stay together; every CJK char and symbol is its own token. */
const TOKEN = /[A-Za-z0-9][A-Za-z0-9'’\-.]*|\s+|[\s\S]/gu;

export function wrapText(
  text: string,
  maxWidth: number,
  size: number,
  measure: Measure,
  family: string,
  weight: number,
): string[] {
  const out: string[] = [];
  for (const paragraph of text.split(/\r?\n/)) {
    const tokens = paragraph.match(TOKEN) ?? [];
    let line = "";
    for (const tok of tokens) {
      const candidate = line + tok;
      if (line && measure(candidate.trimEnd(), size, family, weight) > maxWidth) {
        if (NO_LINE_START.has(tok)) {
          // Hang the punctuation on the current line rather than orphan it.
          out.push(candidate.trimEnd());
          line = "";
          continue;
        }
        out.push(line.trimEnd());
        line = /^\s+$/.test(tok) ? "" : tok;
      } else {
        line = line || !/^\s+$/.test(tok) ? candidate : "";
      }
    }
    if (line.trim() || !out.length || paragraph === "") out.push(line.trimEnd());
  }
  // Drop empty lines produced by trailing spaces, keep intentional blank paragraphs out.
  return out.filter((l, i) => l !== "" || (i > 0 && i < out.length - 1));
}

export interface FitOptions {
  max: number;
  min: number;
  lineHeight: number;
  maxLines: number;
  step?: number;
  /** Re-wrap at the narrowest width that keeps the line count, so lines come out even. */
  balance?: boolean;
}

export interface FitResult {
  size: number;
  lines: string[];
  overflow: boolean;
}

function balanceLines(text: string, lines: string[], width: number, size: number, measure: Measure, family: string, weight: number): string[] {
  if (lines.length < 2) return lines;
  let lo = width * 0.4;
  let hi = width;
  let best = lines;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) / 2;
    const attempt = wrapText(text, mid, size, measure, family, weight);
    if (attempt.length <= lines.length) {
      best = attempt;
      hi = mid;
    } else lo = mid;
  }
  return best;
}

/** Largest font size (stepping down from max) whose wrapped lines fit the box. */
export function fitText(
  text: string,
  box: { w: number; h: number },
  opts: FitOptions,
  measure: Measure,
  family: string,
  weight: number,
): FitResult {
  const step = opts.step ?? Math.max(1, Math.round(opts.max / 60));
  for (let size = opts.max; size >= opts.min; size -= step) {
    const lines = wrapText(text, box.w, size, measure, family, weight);
    if (lines.length <= opts.maxLines && lines.length * size * opts.lineHeight <= box.h) {
      return { size, lines: opts.balance ? balanceLines(text, lines, box.w, size, measure, family, weight) : lines, overflow: false };
    }
  }
  const size = opts.min;
  const maxLines = Math.max(1, Math.min(opts.maxLines, Math.floor(box.h / (size * opts.lineHeight))));
  const lines = wrapText(text, box.w, size, measure, family, weight).slice(0, maxLines);
  let last = lines[lines.length - 1] ?? "";
  while (last && measure(last + "…", size, family, weight) > box.w) last = [...last].slice(0, -1).join("");
  lines[lines.length - 1] = last + "…";
  return { size, lines, overflow: true };
}
