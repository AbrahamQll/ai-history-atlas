import { useState } from 'react';
import MathFormula from './MathFormula';

interface Props {
  onOpenEvent: (id: string) => void;
}

const CHAPTERS = [
  { id: 'thesis', label: '0. Four Birthdates' },
  { id: 'antiquity', label: 'I. Antiquity' },
  { id: 'medieval', label: 'II. Medieval Bridges' },
  { id: 'early-modern', label: 'III. Mechanizing Mind' },
  { id: 'foundations', label: 'IV. Formal Foundations' },
  { id: 'classical', label: 'V. Schism & Winters' },
  { id: 'modern', label: 'VI. Scale to 2026' },
  { id: 'coda', label: 'VII. Matrix & Tensions' },
];

export default function MonographEssay({ onOpenEvent }: Props) {
  const [chapter, setChapter] = useState<string>('all');

  const refLink = (id: string, label: string) => (
    <button
      type="button"
      onClick={() => onOpenEvent(id)}
      className="cursor-pointer border-b border-dotted font-medium transition hover:border-solid"
      style={{ borderColor: 'var(--accent-2)', color: 'var(--accent-2)' }}
    >
      {label}
    </button>
  );

  const show = (id: string) => chapter === 'all' || chapter === id;

  return (
    <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
      {/* Sticky Chapter Navigator */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="atlas-card p-3">
          <div
            className="mb-2 px-2 pb-1.5 font-mono-archival text-[10px] uppercase tracking-[0.2em]"
            style={{ color: 'var(--ink-muted)', borderBottom: '1px solid var(--border)' }}
          >
            Monograph Chapters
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
              Read Full Monograph
            </button>
            {CHAPTERS.map((c) => (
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

      {/* Main Scholarly Prose */}
      <article className="min-w-0 space-y-10 text-[16.5px] leading-[1.85]" style={{ color: 'var(--ink-secondary)' }}>
        {/* Thesis */}
        {show('thesis') && (
          <section className="atlas-card space-y-5 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              Executive Thesis &middot; Four Birthdates
            </p>
            <h2 className="font-editorial text-3xl font-semibold leading-tight sm:text-4xl" style={{ color: 'var(--ink)' }}>
              Artificial Intelligence has no single inventor—and no single birthday.
            </h2>
            <p>
              Conventional textbooks start AI in the summer of 1956 at Dartmouth College. That date names the <em>academic discipline</em>, yet treating it as the origin erases nearly three millennia of philosophical, linguistic, mathematical, and mechanical invention across civilizations. Depending on which layer of intelligence you trace, AI has <strong>four distinct birthdates</strong>:
            </p>
            <div className="overflow-x-auto border-y" style={{ borderColor: 'var(--border)' }}>
              <table className="archival-table">
                <thead>
                  <tr>
                    <th>Root Layer</th>
                    <th>Period</th>
                    <th>Core Conceptual Leap</th>
                    <th>Primary Historical Anchors</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>I. Myth &amp; Imagination</strong></td>
                    <td className="font-mono-archival text-xs">c. 8th–4th c. BCE</td>
                    <td>Imagining engineered beings endowed with mind (<em>noos</em>) and autonomous labor</td>
                    <td>{refLink('homer-iliad', 'Homer, Iliad 18')}; {refLink('liezi-yan-shi', 'Liezi Ch. 5')}; {refLink('aristotle-politics', 'Aristotle, Politics')}</td>
                  </tr>
                  <tr>
                    <td><strong>II. Formal Systems</strong></td>
                    <td className="font-mono-archival text-xs">c. 6th c. BCE–1308</td>
                    <td>Separating syntax and rules from meaning so language, logic, and combinatorics run explicitly</td>
                    <td>{refLink('panini-ashtadhyayi', 'Pāṇini')}; {refLink('mohism-logic', 'Mohism')}; {refLink('nyaya-sutras', 'Nyāya')}; {refLink('aristotle-prior-analytics', 'Prior Analytics')}</td>
                  </tr>
                  <tr>
                    <td><strong>III. Computation &amp; Neurons</strong></td>
                    <td className="font-mono-archival text-xs">1637–1950</td>
                    <td>Programmable engines, Boolean relays, universal machines, binary neurons, probability &amp; entropy</td>
                    <td>{refLink('bayes-1763', 'Bayes')}; {refLink('lovelace-1843', 'Lovelace')}; {refLink('boole-1854', 'Boole')}; {refLink('turing-1936', 'Turing')}; {refLink('mcculloch-pitts-1943', 'McCulloch–Pitts')}</td>
                  </tr>
                  <tr>
                    <td><strong>IV. Named Discipline</strong></td>
                    <td className="font-mono-archival text-xs">Aug 1955 / 1956</td>
                    <td>Coining &ldquo;artificial intelligence&rdquo; as a coordinated scientific program</td>
                    <td>{refLink('dartmouth-1955', 'Dartmouth Proposal (Aug 31, 1955)')}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Section I */}
        {show('antiquity') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              Section I &middot; c. 800 BCE – 200 CE
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              Antiquity: Imagined Agency, Formal Grammar &amp; First Analog Computers
            </h3>
            <p>
              In the mythological register, {refLink('homer-iliad', 'Homer’s Iliad (Book 18)')} depicts Hephaestus forging golden attendants endowed with <em>noos</em> (mind), voice, and strength alongside self-moving bronze tripods and the Cretan guardian Talos. In China, the Daoist {refLink('liezi-yan-shi', 'Liezi (Ch. 5)')} describes Yan Shi’s modular wooden performer whose internal organs separately govern speech, sight, and motion—an early allegory of functionalism (edited by Zhang Zhan c. 4th c. CE). Meanwhile, {refLink('aristotle-politics', 'Aristotle’s Politics (1253b–1254a)')} framed the first economic automation thought experiment: self-weaving shuttles eliminating compulsory labor.
            </p>
            <p>
              Antiquity also built real precision mechanisms. The {refLink('antikythera-mechanism', 'Antikythera Mechanism (c. 2nd c. BCE)')} computed eclipse and planetary cycles with epicyclic bronze gears, while {refLink('hero-alexandria', 'Hero of Alexandria (1st c. CE)')} engineered open-loop theatrical automata driven by steam, falling weights, and siphons.
            </p>
            <p>
              Yet AI’s deepest mathematical DNA came from <strong>formalizing language and inference</strong>. In Gandhāra, {refLink('panini-ashtadhyayi', 'Pāṇini’s Aṣṭādhyāyī')} encoded Sanskrit in ~3,959–3,996 generative sūtras using recursion, silent metadata markers, and metarules—inspiring P. Z. Ingerman (1967) to suggest renaming Backus-Naur Form <em>Panini-Backus Form</em>. Across Eurasia, {refLink('mohism-logic', 'Mohism')} formalized disputation in China, the {refLink('nyaya-sutras', 'Nyāya Sūtras')} codified India’s five-step inference schema, and {refLink('aristotle-prior-analytics', 'Aristotle’s Prior Analytics')} replaced nouns with variables (<em>A, B, C</em>), proving logical validity belongs to structure alone.
            </p>
          </section>
        )}

        {/* Section II */}
        {show('medieval') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              Section II &middot; 500 – 1308 CE
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              Medieval Bridges: Language Tests, Algorithms, Control &amp; Combinatorics
            </h3>
            <p>
              In the {refLink('talmud-sanhedrin', 'Babylonian Talmud (Sanhedrin 65b)')}, Rabbi Zeira speaks to Rava’s artificially created man (<em>gavra</em>)—who fails to answer. Nearly 1,500 years before Turing, <strong>conversational language</strong> served as the boundary dividing living intelligence from an animated artifact.
            </p>
            <p>
              In Abbasid Baghdad, {refLink('al-khwarizmi', 'al-Khwārizmī (c. 820 CE)')} gave computing the word <em>algorithm</em> (<em>Algoritmi</em>)—formalizing finite, repeatable calculation. Shortly after, the {refLink('banu-musa', 'Banū Mūsā brothers (c. 850 CE)')} documented ~<strong>100</strong> pneumatic and self-regulating devices, including a peg-cylinder automatic flute player. In 1206 CE, {refLink('al-jazari-1206', 'Ismāʿīl al-Jazarī')} catalogued <strong>50</strong> devices across six categories (trans. Donald R. Hill, 1974), including camshafts, closed-loop fluid valves, and the Elephant Clock.
            </p>
            <div
              className="border-s-4 p-4 text-sm"
              style={{
                backgroundColor: 'var(--warn-bg)',
                borderColor: 'var(--warn-border)',
                color: 'var(--warn-ink)',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <strong>Source-Critical Erratum:</strong> Popular summaries frequently misstate al-Jazarī’s birth year as &ldquo;1136&rdquo; (unverified in primary sources) and misattribute the Banū Mūsā’s <strong>~100 devices</strong> count to al-Jazarī (whose treatise describes <strong>50 devices</strong>).
            </div>
            <p>
              In Catalonia, {refLink('ramon-llull-1308', 'Ramon Llull (1305–1308)')} completed <em>Ars generalis ultima</em> and <em>Ars brevis</em>: concentric rotating paper disks (volvelles) that combined conceptual letters mechanically—directly influencing Gottfried Wilhelm Leibniz centuries later.
            </p>
          </section>
        )}

        {/* Section III */}
        {show('early-modern') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              Section III &middot; 1637 – 1879 CE
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              Mechanizing the Mind, Probability &amp; The Analytical Engine
            </h3>
            <p>
              {refLink('descartes-1637', 'René Descartes (1637)')} posed two enduring tests against automata: flexible creative language and universal reason. {refLink('pascaline-1642', 'Blaise Pascal (1642)')} delegated arithmetic to brass gears, and {refLink('hobbes-1651', 'Thomas Hobbes (1651)')} went further—defining human reason itself as symbolic &ldquo;reckoning.&rdquo;
            </p>
            <blockquote
              className="border-s-4 px-5 py-3 font-editorial italic"
              style={{
                borderColor: 'var(--accent)',
                backgroundColor: 'var(--surface-alt)',
                color: 'var(--ink)',
              }}
            >
              &ldquo;When a man Reasoneth, hee does nothing else but conceive a summe totall, from Addition of parcels; or conceive a Remainder, from Substraction of one summe from another...&rdquo; — Thomas Hobbes, <em>Leviathan</em>, Ch. 5 (1651)
            </blockquote>
            <p>
              {refLink('leibniz-1666', 'Leibniz (1666)')} fused Llull’s combinatorics with algebra, envisioning a universal language and calculus (<em>&ldquo;Calculemus!&rdquo;</em>)—yet in {refLink('leibniz-mill-1714', 'Monadology §17 (1714)')}, he authored the classic consciousness critique: walk inside a thinking machine enlarged to a mill, and you see only gears pushing gears, never a perception.
            </p>
            <p>
              Meanwhile, {refLink('bayes-1763', 'Thomas Bayes (1763)')} introduced inverse probability—the mathematical backbone of reasoning under uncertainty:
            </p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="P(H \mid D) = \frac{P(D \mid H)\, P(H)}{P(D)}" />
            </div>
            <p>
              In 1804, {refLink('jacquard-loom-1804', 'Joseph Marie Jacquard')} separated machinery from swappable punched cards, inspiring {refLink('babbage-analytical', 'Charles Babbage’s Analytical Engine (1830s)')} (Store, Mill, Operation Cards, branching, loops). In 1843, {refLink('lovelace-1843', 'Ada Lovelace')} published Note G’s Bernoulli algorithm and grasped universal symbol manipulation—<em>&ldquo;weaves algebraical patterns just as the Jacquard-loom weaves flowers and leaves&rdquo;</em>—while posing &ldquo;Lady Lovelace’s Objection.&rdquo; Finally, {refLink('boole-1854', 'George Boole (1847/1854)')} algebraized binary logic and {refLink('frege-1879', 'Gottlob Frege (1879)')} invented quantified predicate logic:
            </p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="\forall x\,(\mathrm{Human}(x) \rightarrow \mathrm{Mortal}(x))" />
            </div>
          </section>
        )}

        {/* Section IV */}
        {show('foundations') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              Section IV &middot; 1931 – 1950
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              Formal Foundations: Computability, Switching, Neurons &amp; Entropy
            </h3>
            <p>
              {refLink('godel-1931', 'Kurt Gödel (1931)')} proved formal incompleteness; {refLink('church-1936', 'Alonzo Church (1936)')} created lambda calculus; and {refLink('turing-1936', 'Alan Turing (1936/1937)')} defined the Universal Turing Machine. In 1937–38, {refLink('shannon-1937', 'Claude Shannon')} wired Boole’s algebra directly onto electrical switching relays.
            </p>
            <p>
              In 1943, {refLink('mcculloch-pitts-1943', 'McCulloch and Pitts')} modeled logical neurons—<strong>without</strong> real-valued trainable weights and <strong>with</strong> an absolute inhibitory veto:
            </p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="y = \mathbf{1}\!\left[\left(\sum x_i^{\text{exc}} \ge \theta\right) \land \left(\sum x_j^{\text{inh}} = 0\right)\right]" />
            </div>
            <p>
              Biologically inspired learning followed in {refLink('hebb-1949', 'Donald Hebb (1949)')}. In 1948, {refLink('wiener-1948', 'Norbert Wiener')} founded <em>Cybernetics</em> around feedback loops, while {refLink('shannon-1948', 'Shannon')} quantified information entropy—the exact foundation of LLM cross-entropy training:
            </p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="H(X) = -\sum_{x} p(x)\log_2 p(x)" />
            </div>
            <p>
              Two years later, {refLink('turing-1950', 'Turing (Mind, Oct. 1950)')} replaced &ldquo;Can machines think?&rdquo; with the Imitation Game, answered nine classic objections, and proposed educating a child-like learning machine from experience.
            </p>
          </section>
        )}

        {/* Section V */}
        {show('classical') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              Section V &middot; 1951 – 1989
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              Dartmouth, The Great Schism, Two AI Winters &amp; Backpropagation
            </h3>
            <p>
              After Minsky and Edmonds’s 40-vacuum-tube maze solver {refLink('snarc-1951', 'SNARC (1951)')}, McCarthy, Minsky, Rochester, and Shannon drafted the {refLink('dartmouth-1955', 'August 31, 1955 Dartmouth Proposal')} coining <strong>artificial intelligence</strong>. Symbolic AI surged via {refLink('logic-theorist-1956', 'Logic Theorist (1955–56, 38 of 52 theorems)')}, {refLink('lisp-1958', 'Lisp (1958/1960)')}, {refLink('dendral-1965', 'DENDRAL (1965)')}, {refLink('eliza-1966', 'ELIZA (1966)')}, and {refLink('shakey-1966', 'Shakey (1966–72)')}. Meanwhile, learning machines emerged via {refLink('rosenblatt-1958', 'Rosenblatt’s Perceptron (1958)')} and {refLink('samuel-1959', 'Arthur Samuel’s checkers (1959)')}:
            </p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="y = f\!\left(\sum_{i=1}^{n} w_i x_i + b\right) \qquad\text{vs. Backprop:}\qquad \theta_{t+1} = \theta_t - \eta\, \nabla_\theta L(\theta_t)" />
            </div>
            <p>
              {refLink('minsky-papert-1969', 'Minsky & Papert’s Perceptrons (1969)')} proved single-layer XOR limits, and the {refLink('lighthill-1973', 'Lighthill Report (1973)')} triggered the <strong>First AI Winter (c. 1973–1980)</strong>. In 1980, {refLink('searle-chinese-room-1980', 'John Searle’s Chinese Room')} revived Leibniz’s critique of syntax without understanding, while commercial expert systems like {refLink('xcon-1980', 'DEC XCON (1980)')} boomed before collapsing into the <strong>Second AI Winter (c. 1987–1993)</strong>. Beneath the surface, {refLink('hopfield-1982', 'Hopfield (1982)')}, {refLink('backprop-1986', 'Rumelhart, Hinton & Williams (1986)')} (building on Linnainmaa 1970 &amp; Werbos 1974), and {refLink('lecun-cnn-1989', 'LeCun’s CNNs (1989)')} forged modern deep learning.
            </p>
          </section>
        )}

        {/* Section VI */}
        {show('modern') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              Section VI &middot; 1997 – 2026
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              Statistical ML, Deep Learning, Self-Attention &amp; Reasoning Agents
            </h3>
            <p>
              {refLink('deep-blue-1997', 'IBM Deep Blue (1997, 3.5–2.5)')} capped classic heuristic search just as {refLink('lstm-1997', 'LSTM (1997)')} and {refLink('imagenet-2009', 'ImageNet (2009)')} readied the data-plus-compute convergence. {refLink('alexnet-2012', 'AlexNet (2012, 15.3% vs 26.2% top-5 error)')} ignited the deep learning revolution; {refLink('word2vec-2013', 'Word2Vec (2013)')} turned meaning into geometry; and {refLink('alphago-2016', 'AlphaGo (2016)')} fused deep networks with reinforcement learning.
            </p>
            <p>
              In June 2017, {refLink('transformer-2017', 'Attention Is All You Need')} introduced parallelizable self-attention:
            </p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\!\left(\frac{QK^T}{\sqrt{d_k}}\right)V" />
            </div>
            <p>
              This architecture unlocked {refLink('gpt1-bert-2018', 'GPT-1 & BERT (2018)')}, {refLink('gpt3-2020', 'GPT-3 (175B, 2020)')}, {refLink('alphafold-2021', 'AlphaFold 2 (2021)')}, and {refLink('instructgpt-2022', 'InstructGPT/RLHF & ChatGPT (Nov. 30, 2022)')}. In 2024, {refLink('openai-o1-2024', 'OpenAI o1')} shifted scaling toward test-time reasoning while the {refLink('nobels-2024', '2024 Nobel Prizes')} honored Hopfield, Hinton, Hassabis, and Jumper. In 2025, {refLink('deepseek-r1-2025', 'DeepSeek-R1 (Nature 645)')} proved open-weight reasoning emerges from pure RL with verifiable rewards. By 2026, the {refLink('un-ai-panel-2026', 'UN 40-Member Scientific Panel (Feb 2026)')} and {refLink('frontier-2026', 'Stanford HAI 2026 AI Index')} mark 88% organizational adoption, a 2.7% U.S.–China benchmark gap, and a &ldquo;jagged frontier&rdquo; where expert science scores coexist with everyday contextual fragility.
            </p>
          </section>
        )}

        {/* Section VII */}
        {show('coda') && (
          <section className="atlas-card space-y-5 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              Coda &middot; Three Recurring Structural Tensions
            </p>
            <ol className="list-decimal space-y-3 ps-5">
              <li><strong>Formal Rules vs. Learned Patterns:</strong> Deduction (Pāṇini, Aristotle, Llull, GOFAI) repeatedly alternated with statistical association (Bayes, Hebb, Rosenblatt, Deep Learning)—now reuniting in verifiable-reward reasoning.</li>
              <li><strong>Simulation vs. Genuine Mind:</strong> Yan Shi, <em>Sanhedrin 65b</em>, Descartes, Leibniz’s mill (1714), Lovelace (1843), Turing (1950), ELIZA (1966), and Searle’s Chinese Room (1980) keep re-asking the same question.</li>
              <li><strong>Ideas Precede Hardware &amp; Data:</strong> Formal grammar waited ~2,400 years for compilers; Boolean algebra waited 83 years for relays; backpropagation waited 26 years for ImageNet and GPUs. AI leaps forward when <em>math, data, algorithms, energy, and compute</em> align.</li>
            </ol>
          </section>
        )}
      </article>
    </div>
  );
}
