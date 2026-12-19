from pathlib import Path
import sys

# Ensure we are inside the Astro project root
if not Path("package.json").exists():
    print("ERROR: package.json not found here.")
    print("Please run this script from the folder that contains package.json and src/.")
    sys.exit(1)

target = Path("src/pages/[locale]/index.astro")
target.parent.mkdir(parents=True, exist_ok=True)

content = r"""---
import BaseLayout from '../../layouts/BaseLayout.astro';
import NeuronLab from '../../components/labs/NeuronLab';
import { LOCALES, type Locale } from '../../i18n/config';
import { loadLocaleData } from '../../i18n/loader';
import events from '../../data/events.json';

export function getStaticPaths() {
  return (Object.keys(LOCALES) as Locale[]).map((locale) => ({
    params: { locale },
  }));
}

const locale = Astro.params.locale as Locale;
const { isTranslated, ui, eventsText } = loadLocaleData(locale);
const sortedEvents = [...events].sort((a, b) => a.yearStart - b.yearStart);
---
<BaseLayout locale={locale} title={ui.siteTitle}>
  {!isTranslated && (
    <div class="mb-6 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
      {ui.translationNotice}
    </div>
  )}

  <section class="mb-14 text-start">
    <span class="inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
      {ui.heroBadge}
    </span>
    <h1 class="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
      {ui.heroTitle}
    </h1>
    <p class="mt-4 max-w-3xl text-lg text-slate-300">
      {ui.heroSubtitle}
    </p>
  </section>

  <section class="relative mb-16 space-y-6 border-s-2 border-slate-800 ps-6">
    {sortedEvents.map((ev) => {
      const text = eventsText[ev.id];
      if (!text) return null;
      return (
        <article class="relative rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-slate-700">
          <span class="absolute -start-[31px] top-7 h-3 w-3 rounded-full bg-amber-400 ring-4 ring-slate-950" />
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="rounded bg-slate-800 px-2 py-0.5 font-mono text-amber-300">
              {text.displayDate}
            </span>
            {ev.lineages.map((l) => (
              <span class="rounded border border-slate-700 px-2 py-0.5 text-slate-400">
                {l}
              </span>
            ))}
          </div>
          <h2 class="mt-3 text-xl font-bold text-slate-100">{text.title}</h2>
          <p class="mt-2 text-slate-300">{text.summary}</p>
          <p class="mt-3 text-sm text-emerald-300">
            <strong>{ui.whyItMatters}:</strong> {text.whyItMatters}
          </p>
          {text.misconceptionCheck && (
            <p class="mt-3 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-sm text-amber-200">
              <strong>{ui.misconceptionCheck}:</strong> {text.misconceptionCheck}
            </p>
          )}
          <a
            href={ev.primarySourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="citation-ltr mt-4 inline-flex items-center gap-1 text-sm font-medium text-sky-400 hover:underline"
          >
            {ui.primarySource} <span class="icon-directional">→</span>
          </a>
        </article>
      );
    })}
  </section>

  <section class="mb-16">
    <h2 class="text-2xl font-bold">{ui.labHeading}</h2>
    <p class="mt-2 mb-6 text-slate-400">{ui.labSubtitle}</p>
    <NeuronLab client:load />
  </section>
</BaseLayout>
"""

target.write_text(content, encoding="utf-8", newline="\n")
print(f"SUCCESS: Created {target} ({target.stat().st_size} bytes)")