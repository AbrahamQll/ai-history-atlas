import { useState } from 'react';
import MathFormula from './MathFormula';
import RichText from './RichText';
import type { AtlasSections } from './constants';

interface Props {
  copy: AtlasSections['monograph'];
  onOpenEvent: (id: string) => void;
}

export default function MonographEssay({ copy, onOpenEvent }: Props) {
  const [chapter, setChapter] = useState<string>('all');
  const show = (id: string) => chapter === 'all' || chapter === id;

  return (
    <div className="grid gap-8 lg:grid-cols-[230px_1fr]">
      {/* Sticky Chapter Navigator */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="atlas-card p-3">
          <div
            className="mb-2 px-2 pb-1.5 font-mono-archival text-[10px] uppercase tracking-[0.2em]"
            style={{ color: 'var(--ink-muted)', borderBottom: '1px solid var(--border)' }}
          >
            {copy.navHeading}
          </div>
          <nav className="flex flex-row gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible no-scrollbar">
            <button
              type="button"
              onClick={() => setChapter('all')}
              className="atlas-btn shrink-0 px-2.5 py-1.5 text-start text-xs font-medium"
              style={
                chapter === 'all'
                  ? { borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }
                  : { borderColor: 'transparent' }
              }
            >
              {copy.readFull}
            </button>
            {copy.chapters.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setChapter(c.id)}
                className="atlas-btn shrink-0 px-2.5 py-1.5 text-start text-xs"
                style={
                  chapter === c.id
                    ? { borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)', color: 'var(--accent)', fontWeight: 600 }
                    : { borderColor: 'transparent', color: 'var(--ink-secondary)' }
                }
              >
                {c.label}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Unabridged Scholarly Prose */}
      <article className="min-w-0 space-y-10 text-[16.5px] leading-[1.85]" style={{ color: 'var(--ink-secondary)' }}>
        {/* CHAPTER 0: THESIS */}
        {show('thesis') && (
          <section className="atlas-card space-y-6 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              {copy.thesis.eyebrow}
            </p>
            <h2 className="font-editorial text-3xl font-semibold leading-tight sm:text-4xl" style={{ color: 'var(--ink)' }}>
              {copy.thesis.heading}
            </h2>
            <p>
              <RichText text={copy.thesis.intro} onOpenEvent={onOpenEvent} />
            </p>
            <ol className="grid gap-2 text-sm sm:grid-cols-2">
              {copy.thesis.ambitions.map((item, i) => (
                <li key={i} className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
                  <RichText text={item} onOpenEvent={onOpenEvent} />
                </li>
              ))}
            </ol>

            <div className="overflow-x-auto border-y" style={{ borderColor: 'var(--border)' }}>
              <table className="archival-table">
                <thead>
                  <tr>
                    {copy.thesis.layersTableHeaders.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {copy.thesis.layersTableRows.map((row, idx) => (
                    <tr key={idx}>
                      <td><RichText text={row[0]} onOpenEvent={onOpenEvent} /></td>
                      <td className="font-mono-archival text-xs">{row[1]}</td>
                      <td><RichText text={row[2]} onOpenEvent={onOpenEvent} /></td>
                      <td><RichText text={row[3]} onOpenEvent={onOpenEvent} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-3 text-sm sm:grid-cols-2">
              <div className="border-s-4 p-4" style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--ink-muted)' }}>
                <div className="font-mono-archival text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                  {copy.thesis.automationLabel}
                </div>
                <p className="mt-1"><RichText text={copy.thesis.automationText} onOpenEvent={onOpenEvent} /></p>
              </div>
              <div className="border-s-4 p-4" style={{ backgroundColor: 'var(--accent-3-soft)', borderColor: 'var(--accent-3)' }}>
                <div className="font-mono-archival text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent-3)' }}>
                  {copy.thesis.intelligenceLabel}
                </div>
                <p className="mt-1"><RichText text={copy.thesis.intelligenceText} onOpenEvent={onOpenEvent} /></p>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <h3 className="font-editorial text-xl font-semibold" style={{ color: 'var(--ink)' }}>
                {copy.thesis.lineagesHeading}
              </h3>
              <ul className="list-disc space-y-1.5 ps-4">
                {copy.thesis.lineagesList.map((line, i) => (
                  <li key={i}><RichText text={line} onOpenEvent={onOpenEvent} /></li>
                ))}
              </ul>
            </div>

            <div className="border-t pt-4 text-xs" style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}>
              <RichText text={copy.thesis.fiveFoundations} onOpenEvent={onOpenEvent} />
            </div>
          </section>
        )}

        {/* CHAPTER I: ANTIQUITY */}
        {show('antiquity') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              {copy.antiquity.eyebrow}
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              {copy.antiquity.heading}
            </h3>
            <p><RichText text={copy.antiquity.p1} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.antiquity.p2} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.antiquity.p3} onOpenEvent={onOpenEvent} /></p>
            <blockquote className="border-s-4 px-5 py-3 font-editorial italic" style={{ borderColor: 'var(--accent)', backgroundColor: 'var(--surface-alt)', color: 'var(--ink)' }}>
              <RichText text={copy.antiquity.quote} onOpenEvent={onOpenEvent} />
            </blockquote>
            <p><RichText text={copy.antiquity.p4} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.antiquity.p5} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.antiquity.p6} onOpenEvent={onOpenEvent} /></p>
            <pre className="citation-ltr overflow-x-auto border p-4 font-mono-archival text-xs" style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)', color: 'var(--ink)' }}>
{`IF   fever = true
AND  cough = true
AND  test_result = positive
THEN diagnosis_candidate = infection`}
            </pre>
          </section>
        )}

        {/* CHAPTER II: MEDIEVAL */}
        {show('medieval') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              {copy.medieval.eyebrow}
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              {copy.medieval.heading}
            </h3>
            <p><RichText text={copy.medieval.p1} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.medieval.p2} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.medieval.p3} onOpenEvent={onOpenEvent} /></p>
            <div className="border-s-4 p-4 text-sm" style={{ backgroundColor: 'var(--warn-bg)', borderColor: 'var(--warn-border)', color: 'var(--warn-ink)' }}>
              <RichText text={copy.medieval.erratum} onOpenEvent={onOpenEvent} />
            </div>
            <p><RichText text={copy.medieval.p4} onOpenEvent={onOpenEvent} /></p>
          </section>
        )}

        {/* CHAPTER III: EARLY MODERN */}
        {show('early-modern') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              {copy.earlyModern.eyebrow}
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              {copy.earlyModern.heading}
            </h3>
            <p><RichText text={copy.earlyModern.p1} onOpenEvent={onOpenEvent} /></p>
            <blockquote className="border-s-4 px-5 py-3 font-editorial italic" style={{ borderColor: 'var(--accent)', backgroundColor: 'var(--surface-alt)', color: 'var(--ink)' }}>
              <RichText text={copy.earlyModern.qDescartes} onOpenEvent={onOpenEvent} />
            </blockquote>
            <p><RichText text={copy.earlyModern.p2} onOpenEvent={onOpenEvent} /></p>
            <blockquote className="border-s-4 px-5 py-3 font-editorial italic" style={{ borderColor: 'var(--accent)', backgroundColor: 'var(--surface-alt)', color: 'var(--ink)' }}>
              <RichText text={copy.earlyModern.qHobbes} onOpenEvent={onOpenEvent} />
            </blockquote>
            <p><RichText text={copy.earlyModern.p3} onOpenEvent={onOpenEvent} /></p>
            <blockquote className="border-s-4 px-5 py-3 font-editorial italic" style={{ borderColor: 'var(--accent-2)', backgroundColor: 'var(--surface-alt)', color: 'var(--ink)' }}>
              <RichText text={copy.earlyModern.qLeibniz} onOpenEvent={onOpenEvent} />
            </blockquote>
            <p><RichText text={copy.earlyModern.p4} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.earlyModern.p5} onOpenEvent={onOpenEvent} /></p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="P(H \mid D) = \frac{P(D \mid H)\, P(H)}{P(D)}" />
            </div>
            <p><RichText text={copy.earlyModern.p6} onOpenEvent={onOpenEvent} /></p>
            <div className="overflow-x-auto border-y" style={{ borderColor: 'var(--border)' }}>
              <table className="archival-table text-sm">
                <thead>
                  <tr>
                    {copy.earlyModern.babbageHeaders.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {copy.earlyModern.babbageRows.map((row, i) => (
                    <tr key={i}>
                      <td><RichText text={row[0]} onOpenEvent={onOpenEvent} /></td>
                      <td><RichText text={row[1]} onOpenEvent={onOpenEvent} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p><RichText text={copy.earlyModern.p7} onOpenEvent={onOpenEvent} /></p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="\forall x\,(\mathrm{Human}(x) \rightarrow \mathrm{Mortal}(x))" />
            </div>
          </section>
        )}

        {/* CHAPTER IV: FORMAL FOUNDATIONS */}
        {show('foundations') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              {copy.foundations.eyebrow}
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              {copy.foundations.heading}
            </h3>
            <p><RichText text={copy.foundations.p1} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.foundations.p2} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.foundations.p3} onOpenEvent={onOpenEvent} /></p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="y = \mathbf{1}\!\left[\left(\sum x_i^{\text{exc}} \ge \theta\right) \land \left(\sum x_j^{\text{inh}} = 0\right)\right]" />
            </div>
            <p><RichText text={copy.foundations.p4} onOpenEvent={onOpenEvent} /></p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="H(X) = -\sum_{x} p(x)\log_2 p(x)" />
            </div>
            <p><RichText text={copy.foundations.p5} onOpenEvent={onOpenEvent} /></p>
            <div className="overflow-x-auto border-y" style={{ borderColor: 'var(--border)' }}>
              <table className="archival-table text-xs">
                <thead>
                  <tr>
                    {copy.foundations.traditionsHeaders.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {copy.foundations.traditionsRows.map((row, i) => (
                    <tr key={i}>
                      <td><RichText text={row[0]} onOpenEvent={onOpenEvent} /></td>
                      <td><RichText text={row[1]} onOpenEvent={onOpenEvent} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* CHAPTER V: CLASSICAL & WINTERS */}
        {show('classical') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              {copy.classical.eyebrow}
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              {copy.classical.heading}
            </h3>
            <p><RichText text={copy.classical.p1} onOpenEvent={onOpenEvent} /></p>
            <blockquote className="border-s-4 px-5 py-3 font-editorial text-[15px] italic" style={{ borderColor: 'var(--accent-2)', backgroundColor: 'var(--surface-alt)', color: 'var(--ink)' }}>
              <RichText text={copy.classical.qDartmouth} onOpenEvent={onOpenEvent} />
              <span className="mt-2 block font-mono-archival text-[11px] not-italic" style={{ color: 'var(--ink-muted)' }}>
                {copy.classical.qDartmouthAuthor}
              </span>
            </blockquote>
            <p><RichText text={copy.classical.p2} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.classical.p3} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.classical.p4} onOpenEvent={onOpenEvent} /></p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="y = f\!\left(\sum_{i=1}^{n} w_i x_i + b\right) \qquad\text{Backprop:}\qquad \theta_{t+1} = \theta_t - \eta\, \nabla_\theta L(\theta_t)" />
            </div>
            <p><RichText text={copy.classical.p5} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.classical.p6} onOpenEvent={onOpenEvent} /></p>
          </section>
        )}

        {/* CHAPTER VI: MODERN & 2026 */}
        {show('modern') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              {copy.modern.eyebrow}
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              {copy.modern.heading}
            </h3>
            <p><RichText text={copy.modern.p1} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.modern.p2} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.modern.p3} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.modern.p4} onOpenEvent={onOpenEvent} /></p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\!\left(\frac{QK^T}{\sqrt{d_k}}\right)V" />
            </div>
            <p><RichText text={copy.modern.p5} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.modern.p6} onOpenEvent={onOpenEvent} /></p>
            <p><RichText text={copy.modern.p7} onOpenEvent={onOpenEvent} /></p>
          </section>
        )}

        {/* CHAPTER VII: CODA */}
        {show('coda') && (
          <section className="atlas-card space-y-6 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              {copy.coda.eyebrow}
            </p>
            <div className="space-y-3">
              <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
                {copy.coda.heading}
              </h3>
              <div className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {copy.coda.pioneers.map((p) => (
                  <div key={p.name} className="atlas-card p-3.5" style={{ backgroundColor: 'var(--surface-alt)' }}>
                    <strong>{p.name}</strong>
                    <p className="mt-1 text-xs">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="atlas-card p-4 text-center font-mono-archival text-xs" style={{ backgroundColor: 'var(--surface-alt)', color: 'var(--ink)' }}>
              <RichText text={copy.coda.ladder} onOpenEvent={onOpenEvent} />
            </div>

            <blockquote className="border-s-4 px-5 py-3 font-editorial text-[16px] italic" style={{ borderColor: 'var(--accent)', backgroundColor: 'var(--surface-alt)', color: 'var(--ink)' }}>
              <RichText text={copy.coda.quote} onOpenEvent={onOpenEvent} />
            </blockquote>

            <ol className="list-decimal space-y-3 ps-5 text-sm">
              {copy.coda.tensions.map((item, i) => (
                <li key={i}><RichText text={item} onOpenEvent={onOpenEvent} /></li>
              ))}
            </ol>
          </section>
        )}
      </article>
    </div>
  );
}
