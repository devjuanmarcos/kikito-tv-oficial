"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/cn/badge";
import { ScrollReveal } from "@/components/ui/cn/scroll-reveal";

import { CHANGELOG, CHANGELOG_CATEGORY_LABEL, type ChangelogCategory } from "./changelog-data";

const CATEGORY_INTENT: Record<ChangelogCategory, "primary" | "info" | "warning"> = {
  novo: "primary",
  melhoria: "info",
  correcao: "warning",
};

const FILTERS: { value: ChangelogCategory | "todos"; label: string }[] = [
  { value: "todos", label: "Tudo" },
  { value: "novo", label: CHANGELOG_CATEGORY_LABEL.novo },
  { value: "melhoria", label: CHANGELOG_CATEGORY_LABEL.melhoria },
  { value: "correcao", label: CHANGELOG_CATEGORY_LABEL.correcao },
];

const MONTH_FORMATTER = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" });
const DAY_FORMATTER = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" });

function monthKey(dateIso: string) {
  return dateIso.slice(0, 7); // "AAAA-MM"
}

export function ChangelogFeed() {
  const [filter, setFilter] = useState<ChangelogCategory | "todos">("todos");

  const groups = useMemo(() => {
    const filtered = filter === "todos" ? CHANGELOG : CHANGELOG.filter((e) => e.category === filter);
    const byMonth = new Map<string, typeof CHANGELOG>();
    for (const entry of filtered) {
      const key = monthKey(entry.date);
      const arr = byMonth.get(key) ?? [];
      arr.push(entry);
      byMonth.set(key, arr);
    }
    return Array.from(byMonth.entries()); // CHANGELOG já vem mais-recente-primeiro, Map preserva a ordem de inserção
  }, [filter]);

  return (
    <section className="kk-section nv-feed" aria-labelledby="nv-title">
      <style>{`
        .nv-head { max-width: 60ch; margin-bottom: clamp(2rem, 4vw, 3rem); }
        .nv-head h1 { margin-top: 0.75rem; }
        .nv-head p { margin-top: 1rem; }

        .nv-filters { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: clamp(2.5rem, 5vw, 3.5rem); }
        .nv-filter { padding: 7px 14px; border-radius: 999px; border: 1px solid var(--ks-rule); background: transparent; color: var(--ks-text-muted); font-size: 0.8125rem; font-weight: 500; cursor: pointer; transition: border-color 140ms, color 140ms, background 140ms; }
        .nv-filter:hover { color: var(--ks-text); border-color: color-mix(in oklch, var(--ks-primary) 40%, var(--ks-rule)); }
        .nv-filter[data-active="true"] { color: var(--ks-primary-fg); background: var(--ks-primary); border-color: var(--ks-primary); }

        .nv-month { font-family: var(--kk-font-display); font-size: 1.0625rem; font-weight: 600; color: var(--ks-text); margin: clamp(2.5rem, 5vw, 3.5rem) 0 1.5rem; text-transform: capitalize; }
        .nv-month:first-of-type { margin-top: 0; }

        /* rail vertical: linha contínua atrás dos pontos de cada entrada */
        .nv-rail { position: relative; display: flex; flex-direction: column; gap: clamp(2rem, 4vw, 2.75rem); padding-left: 28px; }
        .nv-rail::before { content: ""; position: absolute; left: 5px; top: 6px; bottom: 6px; width: 1px; background: var(--ks-rule); }

        .nv-entry { position: relative; }
        .nv-dot { position: absolute; left: -28px; top: 0.4rem; width: 11px; height: 11px; border-radius: 50%; background: var(--ks-lacquer); border: 2px solid var(--ks-primary); }
        .nv-entry[data-cat="melhoria"] .nv-dot { border-color: var(--ks-info); }
        .nv-entry[data-cat="correcao"] .nv-dot { border-color: var(--ks-warning); }

        .nv-meta { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 0.625rem; }
        .nv-date { font-family: ui-monospace, monospace; font-size: 0.75rem; color: var(--ks-text-faint); text-transform: capitalize; }

        .nv-title { font-family: var(--kk-font-display); font-size: clamp(1.25rem, 2vw, 1.5rem); font-weight: 500; line-height: 1.3; color: var(--ks-text); }
        .nv-title a { color: inherit; text-decoration: none; }
        .nv-title a:hover { color: var(--ks-primary); }
        .nv-body { margin-top: 0.5rem; max-width: 62ch; color: var(--ks-text-muted); font-size: 0.9375rem; line-height: 1.7; }

        .nv-empty { color: var(--ks-text-faint); padding: 2rem 0; }
      `}</style>

      <div className="kk-container">
        <header className="nv-head">
          <span className="kk-eyebrow">Novidades</span>
          <h1 id="nv-title" className="kk-headline">
            O que mudou no Kikito.
          </h1>
          <p className="kk-lead">
            Componente novo, categoria nova, melhoria real — tudo que entra no site aparece aqui, na ordem em que
            aconteceu.
          </p>
        </header>

        <div className="nv-filters" role="group" aria-label="Filtrar por tipo">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              className="nv-filter"
              data-active={filter === f.value}
              onClick={() => setFilter(f.value)}
              aria-pressed={filter === f.value}
            >
              {f.label}
            </button>
          ))}
        </div>

        {groups.length === 0 && <p className="nv-empty">Nenhuma novidade nessa categoria ainda.</p>}

        {groups.map(([month, entries]) => (
          <div key={month}>
            <h2 className="nv-month">{MONTH_FORMATTER.format(new Date(`${month}-01T12:00:00`))}</h2>
            <div className="nv-rail">
              {entries.map((entry, i) => (
                <ScrollReveal key={entry.id} animation="slide-up" delay={Math.min(i, 4) * 60} duration={480}>
                  <article id={entry.id} className="nv-entry" data-cat={entry.category}>
                    <span className="nv-dot" aria-hidden="true" />
                    <div className="nv-meta">
                      <Badge intent={CATEGORY_INTENT[entry.category]} variant="soft" size="sm">
                        {CHANGELOG_CATEGORY_LABEL[entry.category]}
                      </Badge>
                      <time className="nv-date" dateTime={entry.date}>
                        {DAY_FORMATTER.format(new Date(`${entry.date}T12:00:00`))}
                      </time>
                    </div>
                    <h3 className="nv-title">
                      {entry.href ? <Link href={entry.href}>{entry.title}</Link> : entry.title}
                    </h3>
                    <p className="nv-body">{entry.body}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
