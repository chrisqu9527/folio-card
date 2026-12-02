import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { folio, type FolioPrompt } from "@/lib/folio";
import { styleKits } from "@/lib/style-kits";
import type { TemplateId } from "@/lib/studio/model";

/** Library entries usable as cover base-image styles: still images, not code films. */
export const libraryImages: FolioPrompt[] = folio.prompts.filter((p) => p.medium === "image" && p.category !== "code");
const byNo = new Map(libraryImages.map((p) => [p.no, p]));

const PICKS: Record<TemplateId, { kits: string[]; tags: RegExp }> = {
  editorial: { kits: ["minimal", "retro"], tags: /极简|编辑|海报|插画/ },
  split: { kits: ["minimal", "retro", "field-guide", "comic"], tags: /插画|绘本|叙事/ },
  fullbleed: { kits: ["field-guide", "retro", "minimal"], tags: /水墨|国风|东方|风景|山水|自然/ },
  notes: { kits: ["notes", "cutaway", "timeline"], tags: /手绘|知识|图鉴|科普/ },
  series: { kits: ["characters", "comic"], tags: /漫画|角色|IP|系列/ },
};

/** Curated FOLIO kit sources first, then tag matches, newest first. */
export function picksFor(template: TemplateId, limit = 12): FolioPrompt[] {
  const conf = PICKS[template];
  const seen = new Set<string>();
  const out: FolioPrompt[] = [];
  const add = (p?: FolioPrompt) => {
    if (p && !seen.has(p.no) && out.length < limit) {
      seen.add(p.no);
      out.push(p);
    }
  };
  for (const id of conf.kits) styleKits.find((k) => k.id === id)?.sources.forEach((no) => add(byNo.get(no)));
  [...libraryImages]
    .sort((a, b) => Number(b.no) - Number(a.no))
    .filter((p) => p.tags.some((t) => conf.tags.test(t)) || conf.tags.test(p.style))
    .forEach(add);
  return out;
}

export function entryByNo(no: string | null): FolioPrompt | undefined {
  return no ? byNo.get(no) : undefined;
}

function search(q: string): FolioPrompt[] {
  const s = q.trim().toLowerCase().replace(/^#/, "");
  if (!s) return [];
  return libraryImages.filter((p) =>
    [p.no, p.title, p.style, p.kicker, p.excerpt, p.creator.name, p.creator.handle, ...p.tags].join("\n").toLowerCase().includes(s),
  );
}

export function LibraryPicker({ template, selectedNo, onSelect }: { template: TemplateId; selectedNo: string | null; onSelect: (no: string) => void }) {
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(24);
  const picks = useMemo(() => picksFor(template), [template]);
  const results = useMemo(() => search(query), [query]);
  const list = query.trim() ? results.slice(0, shown) : picks;

  return (
    <div className="studio-library">
      <label className="studio-search">
        <Search aria-hidden="true" />
        <span className="sr-only">搜索画风库</span>
        <input
          value={query}
          placeholder={`在 ${libraryImages.length} 条画风里搜：水墨、手绘、海报、编号…`}
          onChange={(e) => {
            setQuery(e.target.value);
            setShown(24);
          }}
        />
      </label>
      <p className="studio-note">{query.trim() ? `找到 ${results.length} 条` : "适合这个模板的精选画风"}</p>
      <div className="studio-library-grid" role="listbox" aria-label="画风库">
        {list.map((p) => (
          <button
            key={p.no}
            role="option"
            aria-selected={p.no === selectedNo}
            className={p.no === selectedNo ? "is-on" : ""}
            title={`#${p.no} ${p.title}`}
            onClick={() => onSelect(p.no)}
          >
            <img src={p.covers[0]} alt={p.title} loading="lazy" decoding="async" />
            <span>#{p.no}</span>
          </button>
        ))}
      </div>
      {query.trim() && results.length > shown && (
        <button className="studio-btn" onClick={() => setShown((n) => n + 24)}>
          再看 24 条
        </button>
      )}
    </div>
  );
}
