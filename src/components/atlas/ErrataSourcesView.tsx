import { useMemo, useState } from 'react';
import { type AtlasEvent, type EventTextItem } from './constants';

interface Props {
  events: AtlasEvent[];
  eventsText: Record<string, EventTextItem>;
  onSelect: (id: string) => void;
}

const ATTRIBUTION_MATRIX = [
  { q: 'Earliest literary myth of intelligent artificial beings', fig: 'Homer (Iliad 18, c. 8th c. BCE)', id: 'homer-iliad' },
  { q: 'Formal generative grammar, recursion & metarules (retrospective parallels)', fig: 'Pāṇini (Aṣṭādhyāyī, c. 6th–4th c. BCE)', id: 'panini-ashtadhyayi' },
  { q: 'Classical deductive syllogistic logic', fig: 'Aristotle (Prior Analytics, c. 350 BCE)', id: 'aristotle-prior-analytics' },
  { q: 'Non-Western formal logic & debate traditions', fig: 'Mohism (China) & Nyāya Sūtras (India)', id: 'nyaya-sutras' },
  { q: 'Etymology of "algorithm" (procedures are far older)', fig: 'al-Khwārizmī (c. 820 CE)', id: 'al-khwarizmi' },
  { q: 'Programmable hydraulic sequencing & mechanical feedback valves', fig: 'Banū Mūsā (c. 850) & al-Jazarī (1206)', id: 'al-jazari-1206' },
  { q: 'Combinatorial wheel scheme for theological disputation', fig: 'Ramon Llull (1305–1308)', id: 'ramon-llull-1308' },
  { q: 'Universal calculus & consciousness Mill critique', fig: 'G. W. Leibniz (1666 / 1714)', id: 'leibniz-mill-1714' },
  { q: 'Inverse probability (Bayesian inference)', fig: 'Thomas Bayes (1763) & Judea Pearl (Bayesian Nets)', id: 'bayes-1763' },
  { q: 'Programmable engine & symbolic insight', fig: 'Charles Babbage & Ada Lovelace (1830s / 1843)', id: 'lovelace-1843' },
  { q: 'Binary algebra & electrical relay switching', fig: 'George Boole (1854) & Claude Shannon (1937)', id: 'shannon-1937' },
  { q: 'Formal computability & production systems', fig: 'Kurt Gödel, Alonzo Church, Emil Post & Alan Turing', id: 'turing-1936' },
  { q: 'Universal computability & Imitation Game', fig: 'Alan M. Turing (1936/37 & Oct 1950)', id: 'turing-1950' },
  { q: 'First mathematical binary neuron (unweighted + veto)', fig: 'Warren McCulloch & Walter Pitts (1943)', id: 'mcculloch-pitts-1943' },
  { q: 'Information entropy & cybernetics', fig: 'Claude Shannon & Norbert Wiener (1948)', id: 'shannon-1948' },
  { q: 'Naming AI & organizing the field', fig: 'McCarthy, Minsky, Rochester & Shannon (1955–56)', id: 'dartmouth-1955' },
  { q: 'Trainable weights & "Machine Learning"', fig: 'Frank Rosenblatt (1958) & Arthur Samuel (1959)', id: 'rosenblatt-1958' },
  { q: 'Backpropagation, Boltzmann & deep learning revival', fig: 'Linnainmaa / Werbos; Rumelhart, Hinton, Sejnowski, LeCun & Yoshua Bengio', id: 'backprop-1986' },
  { q: 'Parallel self-attention architecture (all 8 co-authors)', fig: 'Vaswani, Shazeer, Parmar, Uszkoreit, Jones, Gomez, Kaiser & Polosukhin (2017)', id: 'transformer-2017' },
  { q: 'Open-weight RLVR reasoning (R1-Zero pure RL; R1 multi-stage)', fig: 'DeepSeek-AI / corr. Wenfeng Liang (Jan / Sept 2025)', id: 'deepseek-r1-2025' },
];

const ERRATA = [
  {
    myth: 'AI was invented at Dartmouth College in 1956.',
    fact: '1956 was the workshop that named the academic discipline; the proposal itself is dated August 31, 1955, and the underlying math, logic, grammar, and automata span nearly 2,800 years.',
    id: 'dartmouth-1955',
  },
  {
    myth: 'McCulloch & Pitts (1943) used weighted sums y = 1 if Σ wᵢxᵢ ≥ θ.',
    fact: 'Anachronism! That weighted-sum rule belongs to Rosenblatt’s 1958 Perceptron. As Piccinini (2004) showed, the 1943 model used equal unweighted excitatory pulses, an absolute inhibitory veto, and zero learning rule.',
    id: 'mcculloch-pitts-1943',
  },
  {
    myth: 'Ismāʿīl al-Jazarī (1136–1206) built over 100 mechanical devices.',
    fact: 'Two conflated errors: primary sources do NOT establish al-Jazarī’s birth year ("1136" is unverified), and the ~100-device count belongs to the 9th-century Banū Mūsā brothers; al-Jazarī’s 1206 treatise covers 50 devices.',
    id: 'al-jazari-1206',
  },
  {
    myth: 'Rumelhart, Hinton & Williams invented backpropagation in 1986.',
    fact: 'They popularized it for learning hidden representations in Nature 323—building on reverse-mode automatic differentiation by Seppo Linnainmaa (1970) and neural backpropagation in Paul Werbos’s Beyond Regression (1974).',
    id: 'backprop-1986',
  },
  {
    myth: 'The Liezi automaton story proves humanoid robots existed in 4th c. BCE China.',
    fact: 'Modern philologists (incl. A. C. Graham) date the received Liezi text edited by Zhang Zhan to c. 4th century CE, and interpret Yan Shi’s performer as a functionalist literary allegory.',
    id: 'liezi-yan-shi',
  },
  {
    myth: 'Hero of Alexandria lived in the 3rd–2nd century BCE.',
    fact: 'Modern consensus (informed by Otto Neugebauer and anchored by Hero’s mention of an Alexandrian lunar eclipse in 62 CE) places Hero in the 1st century CE.',
    id: 'hero-alexandria',
  },
];

const CURATED_ARCHIVES = [
  { title: 'Turing Digital Archive — Computing Machinery & Intelligence', org: "King's College, Cambridge", url: 'https://turingarchive.kings.cam.ac.uk/computing-machinery-and-intelligence', note: 'Primary archival scans and manuscripts of Alan Turing’s 1950 paper.' },
  { title: 'Turing (1936) — On Computable Numbers (PDF mirrors)', org: 'Stanford CS / Virginia CS', url: 'https://cs.stanford.edu/people/trevisan/cs172-07/turing36.pdf', note: 'Direct readable PDF of Turing’s 1936/1937 LMS paper.' },
  { title: 'Turing (1936) — Virginia CS PDF Copy', org: 'University of Virginia', url: 'https://www.cs.virginia.edu/~robins/Turing_Paper_1936.pdf', note: 'Alternate direct mirror cited in Persian research draft.' },
  { title: 'Improving Language Understanding by Generative Pre-Training (GPT-1)', org: 'OpenAI (Radford et al., 2018)', url: 'https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf', note: 'Original GPT-1 research paper introducing generative pretraining + fine-tuning.' },
  { title: 'Introducing ChatGPT (November 30, 2022)', org: 'OpenAI', url: 'https://openai.com/index/chatgpt/', note: 'Original public release announcement.' },
  { title: 'Attention Is All You Need — Official NeurIPS 2017 PDF', org: 'NeurIPS Proceedings (Vol. 30)', url: 'https://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf', note: 'Official conference PDF alongside doi:10.48550/arXiv.1706.03762.' },
  { title: 'OECD — Artificial Intelligence in Society (2019)', org: 'OECD (PDF)', url: 'https://www.oecd.org/content/dam/oecd/en/publications/reports/2019/06/artificial-intelligence-in-society_c0054fa1/eedfee77-en.pdf', note: 'Policy and technical evolution overview.' },
  { title: 'Tsinghua AI General Education Redbook', org: 'Tsinghua University', url: 'https://aige.cs.tsinghua.edu.cn/redbook/en/index.html', note: 'University curriculum reference on AI foundations and history.' },
  { title: 'George Boole — Digitized Early Editions (1847 / 1854)', org: 'Internet Archive', url: 'https://archive.org/search?query=title:%22The+Mathematical+Analysis+of+Logic%22+AND+creator:Boole', note: 'Original scans of The Mathematical Analysis of Logic.' },
  { title: 'Norbert Wiener — Cybernetics (1948) Editions', org: 'Internet Archive', url: 'https://archive.org/search?query=title:Cybernetics+AND+creator:Norbert+Wiener', note: 'Historical digitized editions of Cybernetics.' },
  { title: 'Stanford AI100 — Appendix I: A Short History of AI', org: 'Stanford University', url: 'https://ai100.stanford.edu/reports/2016-report/appendix-i-short-history-ai', note: 'Academic survey of symbolic systems, winters, and modern AI.' },
  { title: 'Stanford Encyclopedia of Philosophy — Artificial Intelligence', org: 'Stanford SEP', url: 'https://plato.stanford.edu/entries/artificial-intelligence/', note: 'Philosophical and historical analysis of AI foundations.' },
  { title: 'Piccinini (2004) — First Computational Theory of Mind & Brain', org: 'Synthese 141(2), pp. 175–215 (DOI)', url: 'https://doi.org/10.1023/B:SYNT.0000043018.52445.3e', note: 'Definitive close reading showing McCulloch–Pitts (1943) lacked trainable weights.' },
  { title: 'BERT — Pre-training of Deep Bidirectional Transformers', org: 'Devlin et al. (2018) · arXiv:1810.04805', url: 'https://arxiv.org/abs/1810.04805', note: 'Bidirectional masked language modeling counterpart to GPT-1.' },
  { title: 'InstructGPT — Training LMs with Human Feedback (RLHF)', org: 'Ouyang et al. (2022) · arXiv:2203.02155', url: 'https://arxiv.org/abs/2203.02155', note: 'RLHF alignment method behind modern conversational assistants.' },
  { title: '2024 Nobel Prize in Chemistry — AlphaFold & Protein Design', org: 'NobelPrize.org', url: 'https://www.nobelprize.org/prizes/chemistry/2024/summary/', note: 'Demis Hassabis & John Jumper (half) with David Baker (half).' },
  { title: 'OpenAI o1 — Learning to Reason with LLMs', org: 'OpenAI (Sept 12, 2024)', url: 'https://openai.com/index/learning-to-reason-with-llms/', note: 'Technical overview of RL-trained internal chain-of-thought reasoning.' },
  { title: 'Stanford HAI 2026 AI Index Report (Full PDF)', org: 'Stanford HAI · arXiv:2606.15708', url: 'https://arxiv.org/abs/2606.15708', note: 'Complete downloadable 9th edition AI Index dataset and chapters.' },
];

export default function ErrataSourcesView({ events, eventsText, onSelect }: Props) {
  const [sub, setSub] = useState<'errata' | 'matrix' | 'bib' | 'archives'>('errata');
  const [bibQuery, setBibQuery] = useState('');

  const filteredBib = useMemo(() => {
    const q = bibQuery.trim().toLowerCase();
    return [...events]
      .filter((e) => {
        if (!q) return true;
        return (
          (e.citation || '').toLowerCase().includes(q) ||
          (e.figure || '').toLowerCase().includes(q) ||
          e.primarySourceUrl.toLowerCase().includes(q) ||
          (eventsText[e.id]?.title || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.yearStart - b.yearStart);
  }, [events, eventsText, bibQuery]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'errata', label: `Myth vs. Primary Source (${ERRATA.length})` },
          { id: 'matrix', label: 'Who Actually Invented AI?' },
          { id: 'bib', label: `Bibliography (${events.length})` },
          { id: 'archives', label: `Curated Archives (${CURATED_ARCHIVES.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSub(t.id as typeof sub)}
            className="atlas-btn px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.08em]"
            style={
              sub === t.id
                ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' }
                : undefined
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      {sub === 'errata' && (
        <div className="grid gap-4 md:grid-cols-2">
          {ERRATA.map((item) => (
            <article key={item.id} className="atlas-card flex flex-col justify-between gap-4 p-5">
              <div className="space-y-3">
                <div className="border-s-4 ps-3" style={{ borderColor: 'var(--accent)' }}>
                  <div className="font-mono-archival text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
                    Common Myth / Error
                  </div>
                  <p className="font-editorial mt-1 text-base font-semibold" style={{ color: 'var(--ink)' }}>
                    &ldquo;{item.myth}&rdquo;
                  </p>
                </div>
                <div className="border-s-4 ps-3" style={{ borderColor: 'var(--accent-3)' }}>
                  <div className="font-mono-archival text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent-3)' }}>
                    Verified Primary-Source Record
                  </div>
                  <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {item.fact}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelect(item.id)}
                className="atlas-btn self-start px-3 py-1.5 text-xs font-medium"
                style={{ color: 'var(--accent-2)', borderColor: 'var(--accent-2)' }}
              >
                Open Dossier &rarr;
              </button>
            </article>
          ))}
        </div>
      )}

      {sub === 'matrix' && (
        <div className="atlas-card overflow-x-auto">
          <table className="archival-table">
            <thead>
              <tr>
                <th>Historical Question</th>
                <th>Foundational Figure(s) &amp; Date</th>
                <th>Dossier</th>
              </tr>
            </thead>
            <tbody>
              {ATTRIBUTION_MATRIX.map((row) => (
                <tr key={row.q}>
                  <td className="font-medium" style={{ color: 'var(--ink)' }}>{row.q}</td>
                  <td>{row.fig}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => onSelect(row.id)}
                      className="atlas-btn px-2.5 py-1 text-[11px] font-medium"
                      style={{ color: 'var(--accent-2)' }}
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {sub === 'bib' && (
        <div className="space-y-4">
          <input
            type="search"
            value={bibQuery}
            onChange={(e) => setBibQuery(e.target.value)}
            placeholder="Filter bibliography by author, journal, year, DOI, or arXiv ID..."
            className="atlas-input w-full px-4 py-2.5 text-sm"
          />
          <div className="atlas-card overflow-x-auto">
            <table className="archival-table text-xs">
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Figure / Author</th>
                  <th>Citation</th>
                  <th>Source Link</th>
                </tr>
              </thead>
              <tbody>
                {filteredBib.map((ev) => (
                  <tr key={ev.id}>
                    <td className="citation-ltr font-mono-archival whitespace-nowrap font-semibold" style={{ color: 'var(--accent)' }}>
                      {eventsText[ev.id]?.displayDate || ev.yearStart}
                    </td>
                    <td className="font-medium" style={{ color: 'var(--ink)' }}>{ev.figure || eventsText[ev.id]?.title}</td>
                    <td className="citation-ltr font-mono-archival text-[11px]">{ev.citation || eventsText[ev.id]?.title}</td>
                    <td className="whitespace-nowrap">
                      <a
                        href={ev.primarySourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="citation-ltr font-medium underline"
                        style={{ color: 'var(--accent-2)' }}
                      >
                        Open &nearr;
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {sub === 'archives' && (
        <div className="grid gap-3 md:grid-cols-2">
          {CURATED_ARCHIVES.map((a) => (
            <a
              key={a.url}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="atlas-card-interactive flex flex-col justify-between gap-2 p-4 no-underline"
            >
              <div>
                <div className="font-mono-archival text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent)' }}>
                  {a.org}
                </div>
                <div className="font-editorial mt-1 text-base font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                  {a.title}
                </div>
                <p className="mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>{a.note}</p>
              </div>
              <span className="citation-ltr font-mono-archival text-[10px] underline" style={{ color: 'var(--accent-2)' }}>
                Open Archive &nearr;
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
