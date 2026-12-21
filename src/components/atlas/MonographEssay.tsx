import { useState } from 'react';
import MathFormula from './MathFormula';

interface Props {
  onOpenEvent: (id: string) => void;
}

const CHAPTERS = [
  { id: 'thesis', label: '0. Layers & Ambitions' },
  { id: 'antiquity', label: 'I. Antiquity' },
  { id: 'medieval', label: 'II. Medieval Bridges' },
  { id: 'early-modern', label: 'III. Mechanizing Mind' },
  { id: 'foundations', label: 'IV. Formal Foundations' },
  { id: 'classical', label: 'V. Schism & Winters' },
  { id: 'modern', label: 'VI. Scale to 2026' },
  { id: 'coda', label: 'VII. Pioneers & Coda' },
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

  const extLink = (href: string, label: string) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="citation-ltr border-b border-dotted font-medium transition hover:border-solid"
      style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
    >
      {label} ↗
    </a>
  );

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

      {/* Main Unabridged Scholarly Prose */}
      <article className="min-w-0 space-y-10 text-[16.5px] leading-[1.85]" style={{ color: 'var(--ink-secondary)' }}>
        {/* ============================================================
            CHAPTER 0: THESIS, 6 AMBITIONS, 4 HISTORICAL LAYERS, 5 FOUNDATIONS, 7 LINEAGES
           ============================================================ */}
        {show('thesis') && (
          <section className="atlas-card space-y-6 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              Executive Thesis &middot; Four Historical Layers &middot; Unabridged Edition
            </p>
            <h2 className="font-editorial text-3xl font-semibold leading-tight sm:text-4xl" style={{ color: 'var(--ink)' }}>
              Artificial Intelligence has no single inventor—and no single birthday.
            </h2>
            <p>
              The history of AI does not begin with ChatGPT, Alan Turing, computers, or even electronic circuits. Treating the summer of 1956 at Dartmouth College as the origin mistakes the <em>institutional naming of an academic discipline</em> for the origin of the idea, the mathematics, or the machinery. Its roots emerge from <strong>six independent but eventually converging human ambitions</strong>:
            </p>
            <ol className="grid gap-2 text-sm sm:grid-cols-2">
              <li className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}><strong>1. The philosophical ambition:</strong> Understand what intelligence, reasoning, knowledge, and thought actually are.</li>
              <li className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}><strong>2. The mathematical ambition:</strong> Express reasoning and logical inference through formal systems.</li>
              <li className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}><strong>3. The mechanical ambition:</strong> Construct machines performing operations tied to human intelligence.</li>
              <li className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}><strong>4. The computational ambition:</strong> Establish whether a machine can execute general problem-solving procedures.</li>
              <li className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}><strong>5. The neurological ambition:</strong> Test whether cognition emerges from networks of simple units.</li>
              <li className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}><strong>6. The scientific ambition:</strong> Build artificial systems that learn, reason, perceive, communicate, and act autonomously.</li>
            </ol>

            {/* Four Historical Layers Table */}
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
                    <td>Imagining engineered beings endowed with mind (<em>noos</em>), modular organs, and autonomous labor</td>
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

            {/* Automaton vs Intelligence */}
            <div className="grid gap-3 text-sm sm:grid-cols-2">
              <div className="border-s-4 p-4" style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--ink-muted)' }}>
                <div className="font-mono-archival text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>Automation</div>
                <p className="mt-1">An <strong>automaton</strong> executes predetermined mechanical sequences without choosing responses from an internal model.</p>
              </div>
              <div className="border-s-4 p-4" style={{ backgroundColor: 'var(--accent-3-soft)', borderColor: 'var(--accent-3)' }}>
                <div className="font-mono-archival text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent-3)' }}>Intelligence</div>
                <p className="mt-1">An <strong>intelligent system</strong> observes its environment, maintains internal representations, selects actions, reasons, adapts, or learns.</p>
              </div>
            </div>

            {/* Seven Converging Lineages */}
            <div className="space-y-2 text-sm">
              <h3 className="font-editorial text-xl font-semibold" style={{ color: 'var(--ink)' }}>
                Seven Converging Intellectual Lineages
              </h3>
              <ul className="space-y-1.5 ps-4 list-disc">
                <li><strong>Automata &amp; Embodied Engineering:</strong> Homer &rarr; <em>Liezi</em> &rarr; Hero &rarr; Banū Mūsā &rarr; al-Jazarī &rarr; Jacquard &rarr; Shakey &rarr; modern robotics.</li>
                <li><strong>Formal Linguistics &amp; Generative Syntax:</strong> Pāṇini &rarr; <em>Sanhedrin 65b</em> &rarr; Descartes’s language test &rarr; Turing (1950) &rarr; Lisp &rarr; ELIZA &rarr; Word2Vec &rarr; Transformers &amp; LLMs.</li>
                <li><strong>Formal Logic &amp; Symbolic Reasoning:</strong> Aristotle &rarr; <em>Nyāya</em> &amp; Mohism &rarr; Llull &rarr; Leibniz &rarr; Boole &rarr; Frege &rarr; Gödel &rarr; Logic Theorist &rarr; DENDRAL / XCON &rarr; verifiable reasoning.</li>
                <li><strong>Algorithms, Mechanization &amp; Universal Computation:</strong> al-Khwārizmī &rarr; Pascal &rarr; Babbage &amp; Lovelace &rarr; Church &amp; Turing &rarr; Shannon (1937) &rarr; stored-program computers &rarr; GPU clusters.</li>
                <li><strong>Control, Feedback &amp; Cybernetics:</strong> Hero’s siphons &rarr; Banū Mūsā &amp; al-Jazarī valves &rarr; Wiener (1948) &rarr; RL &rarr; AlphaGo &rarr; RLHF &amp; RLVR agents.</li>
                <li><strong>Probability &amp; Information Theory:</strong> Bayes (1763) &rarr; Shannon (1948 entropy) &rarr; statistical ML (1990s) &rarr; cross-entropy LLM pretraining.</li>
                <li><strong>Neuroscience &amp; Connectionism:</strong> McCulloch &amp; Pitts (1943) &rarr; Hebb (1949) &rarr; SNARC (1951) &rarr; Rosenblatt (1958) &rarr; Hopfield (1982) &rarr; Backprop (1970/74/86) &rarr; CNNs (1989) &rarr; LSTM (1997) &rarr; AlexNet (2012) &rarr; reasoning models.</li>
              </ul>
            </div>

            {/* Five Foundations Synthesis */}
            <div className="border-t pt-4 text-xs" style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}>
              <strong>Equivalent Five-Foundation View:</strong> (1) Formal Logic &amp; Symbolic Reasoning &middot; (2) Mechanization &amp; General Computation &middot; (3) Neuroscience &amp; Connectionism &middot; (4) Information, Probability &amp; Learning &middot; (5) Control, Feedback &amp; Autonomous Behavior.
            </div>
          </section>
        )}

        {/* ============================================================
            CHAPTER I: ANTIQUITY
           ============================================================ */}
        {show('antiquity') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              Section I &middot; c. 800 BCE – 200 CE
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              Antiquity: Imagined Agency, Formal Grammar, Logic &amp; First Analog Computers
            </h3>
            <p>
              In the mythological register, {refLink('homer-iliad', 'Homer’s Iliad, Book 18')} (c. 750–700 BCE) depicts Hephaestus forging self-moving bronze tripods and golden attendants endowed with mind (<em>noos/nous</em>), voice (<em>audē</em>), and strength (<em>sthenos</em>)—alongside <strong>Talos</strong>, the bronze giant patrolling Crete powered by divine fluid (<em>ichor</em>) sealed at the ankle. Classical historian <strong>Adrienne Mayor</strong> (<em>Gods and Robots</em>, Princeton Univ. Press, 2018) describes these myths as ancient explorations of <em>biotechne</em> (&ldquo;life through craft&rdquo;), showing humanity imagined made-not-born intelligent artifacts millennia before electronics.
            </p>
            <p>
              In China, the Daoist {refLink('liezi-yan-shi', 'Liezi (Ch. 5, Tang Wen)')} describes Yan Shi presenting King Mu of Zhou (trad. reign <strong>1023–957 BCE</strong>) with a humanoid performer whose modular internal organs govern speech, sight, and motion. Modern sinologists (notably <strong>A. C. Graham</strong>) show the received text edited by Eastern Jin commentator <strong>Zhang Zhan</strong> is largely a <strong>Wei–Jin period compilation (c. 4th c. CE)</strong> shaped by Neo-Daoist and Buddhist currents—making it a striking literary allegory of functionalism rather than physical engineering evidence.
            </p>
            <p>
              Meanwhile, {refLink('aristotle-politics', 'Aristotle’s Politics I.4 (1253b33–1254a1)')} posed the first economic automation thought experiment:
            </p>
            <blockquote className="border-s-4 px-5 py-3 font-editorial italic" style={{ borderColor: 'var(--accent)', backgroundColor: 'var(--surface-alt)', color: 'var(--ink)' }}>
              &ldquo;For if every tool could perform its own work when ordered, or by seeing what to do in advance, like the statues of Daedalus in the story, or the tripods of Hephaestus which the poet says &lsquo;enter self-moved the company divine,&rsquo;—if thus shuttles wove and quills played harps of themselves, master-craftsmen would have no need of assistants and masters no need of slaves.&rdquo;
            </blockquote>
            <p>
              Antiquity also engineered real hardware. The {refLink('antikythera-mechanism', 'Antikythera Mechanism (c. 2nd c. BCE)')} computed eclipses and astronomical cycles via bronze epicyclic gears (decoded in <em>Nature</em>, Nov. 2006), while {refLink('hero-alexandria', 'Hero of Alexandria')}—dated by modern consensus (informed by <strong>Otto Neugebauer</strong>) to the <strong>1st c. CE</strong> via his reference to a <strong>62 CE</strong> lunar eclipse—documented open-loop steam, weight, and siphon automata in <em>Pneumatica</em> and <em>Automata</em>.
            </p>
            <p>
              Yet AI’s deepest mathematical DNA came from <strong>formalizing language and inference</strong>. In Gandhāra, {refLink('panini-ashtadhyayi', 'Pāṇini’s Aṣṭādhyāyī')} encoded Sanskrit in ~3,959–3,996 generative sūtras (8 chapters, 32 <em>pādas</em>) using the <em>Śiva Sūtras</em> (<em>Akṣarasamāmnāya</em>), auxiliary diacritic markers (<em>anubandhas</em>), rule inheritance (<em>anuvṛtti</em>), recursion, and conflict-resolution metarules—a formal grammatical system with striking retrospective parallels to modern formal-language theory. In 1967, <strong>P. Z. Ingerman</strong> ({extLink('https://doi.org/10.1145/363162.363165', 'CACM 10(3), p. 137')}) proposed renaming <strong>ALGOL 60</strong>’s Backus-Naur Form to <em>Panini-Backus Form</em> (<strong>PBF</strong>). Independently, {refLink('mohism-logic', 'Mohism')} (<em>Mozi</em>, Later Mohist canons) analyzed disputation in China, and Akṣapāda Gautama’s {refLink('nyaya-sutras', 'Nyāya Sūtras')} (dating uncertain; commonly placed c. 2nd c. BCE–2nd c. CE) codified <em>pramāṇa</em> epistemology and a five-step deductive-inductive syllogism (<em>pañcāvayava</em>: proposition, reason, example with universal concomitance, application, conclusion).
            </p>
            <p>
              In Athens, {refLink('aristotle-prior-analytics', 'Aristotle’s Prior Analytics')} replaced concrete nouns with schematic letters (<em>A, B, C</em>), proving deductive validity belongs to structural form alone (e.g., <em>All humans are mortal; Socrates is human; therefore Socrates is mortal</em>). That intellectual continuity survives in modern rule-based expert systems:
            </p>
            <pre className="citation-ltr overflow-x-auto border p-4 font-mono-archival text-xs" style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)', color: 'var(--ink)' }}>
{`IF   fever = true
AND  cough = true
AND  test_result = positive
THEN diagnosis_candidate = infection`}
            </pre>
          </section>
        )}

        {/* ============================================================
            CHAPTER II: MEDIEVAL BRIDGES
           ============================================================ */}
        {show('medieval') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              Section II &middot; c. 400 – 1308 CE
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              Medieval Bridges: Language Tests, Algorithms, Control &amp; Combinatorics
            </h3>
            <p>
              In the {refLink('talmud-sanhedrin', 'Babylonian Talmud (Sanhedrin 65b)')}, compiled c. 4th–6th c. CE and predating medieval Prague Golem legends by a millennium, Rava creates an artificial man (Aramaic <em>gavra</em>, גברא) and sends him to Rabbi Zeira. When Rabbi Zeira speaks to him, he fails to answer—and is told: <strong>&ldquo;Return to your dust.&rdquo;</strong> In a modern retrospective reading, this narrative parallels the Turing Test intuition by treating conversational language as a boundary between an animated artifact and a living mind.
            </p>
            <p>
              In Abbasid Baghdad, the Persian mathematician <strong>Muḥammad ibn Mūsā</strong> {refLink('al-khwarizmi', 'al-Khwārizmī (c. 820 CE)')}—associated with the scholarly circle often called the House of Wisdom (<em>Bayt al-Ḥikma</em>, whose exact institutional character historians debate)—authored <em>Kitāb al-mukhtaṣar fī ḥisāb al-jabr wa-l-muqābala</em>, translated into Latin in <strong>Segovia (c. 1145 CE)</strong> by <strong>Robert of Chester</strong> and in <strong>Toledo</strong> by <strong>Gerard of Cremona</strong>, plus an arithmetic treatise opening <em>Dixit Algorizmi</em> (<em>Algoritmi de numero Indorum</em>), yielding the modern word <strong>algorithm</strong> (even though systematic algorithmic procedures existed much earlier across Babylonian, Egyptian, Greek, and Indian mathematics).
            </p>
            <p>
              Shortly afterward, the {refLink('banu-musa', 'Banū Mūsā brothers (c. 830–850 CE)')}—<strong>Muḥammad, Aḥmad, and al-Ḥasan ibn Mūsā</strong>—documented roughly <strong>100</strong> pneumatic, hydraulic, and self-regulating devices (trans. <strong>Donald R. Hill, 1979</strong>), including two-position feedback valves and a peg-cylinder automatic flute player. In 1206 CE in Artuqid Diyarbakır, <strong>Badīʿ al-Zamān Abū al-ʿIzz ibn Ismāʿīl ibn al-Razzāz</strong> {refLink('al-jazari-1206', 'al-Jazarī')} documented <strong>50</strong> devices across six categories (trans. <strong>Donald R. Hill, 1974</strong>)—including camshafts, <strong>crankshafts</strong>, automated <strong>handwashing servants</strong>, musical boat automata, mechanical closed-loop flow valves (engineering control, not adaptive intelligence), and the Elephant Clock (Met Museum folio <strong>57.51.23</strong>).
            </p>
            <div className="border-s-4 p-4 text-sm" style={{ backgroundColor: 'var(--warn-bg)', borderColor: 'var(--warn-border)', color: 'var(--warn-ink)' }}>
              <strong>Source-Critical Erratum:</strong> Popular summaries frequently misstate al-Jazarī’s birth year as &ldquo;1136&rdquo; (unverified in primary sources) and misattribute the Banū Mūsā’s <strong>~100 devices</strong> count to al-Jazarī (whose treatise describes <strong>50 devices</strong>).
            </div>
            <p>
              In Mallorca, Catalonia, the Franciscan tertiary {refLink('ramon-llull-1308', 'Ramon Llull (c. 1232–1316)')} refined earlier drafts (c. 1274) into <em>Ars generalis ultima</em> (1305–1308) and <em>Ars brevis</em> (1308): concentric rotating paper disks (volvelles) combining letter-coded categories for theological apologetics (without formal deductive proof rules or general computation)—later studied by Leibniz in his vision of mechanized logic.
            </p>
          </section>
        )}

        {/* ============================================================
            CHAPTER III: EARLY MODERN & 19TH CENTURY
           ============================================================ */}
        {show('early-modern') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              Section III &middot; 1637 – 1879 CE
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              Mechanizing the Mind, Probability &amp; The Analytical Engine
            </h3>
            <p>
              In <em>Discours de la Méthode</em> Part V (1637; <strong>AT VI 56–60; CSM I 139–140</strong>), {refLink('descartes-1637', 'René Descartes')} viewed animals as purely physical automata (<em>bête-machine</em>), yet posed &ldquo;two most certain tests&rdquo; (<em>deux moyens très-certains</em>): (1) <strong>creative, open-ended language</strong>, and (2) <strong>reason as a universal instrument</strong> adaptable to all contingencies (whereas mechanical automata require a separate physical configuration for each specific action):
            </p>
            <blockquote className="border-s-4 px-5 py-3 font-editorial italic" style={{ borderColor: 'var(--accent)', backgroundColor: 'var(--surface-alt)', color: 'var(--ink)' }}>
              &ldquo;They could never use words or other signs arranged in such a manner as is competent to us in order to declare our thoughts to others...&rdquo; — John Veitch trans. (1901), {extLink('https://www.gutenberg.org/ebooks/59', 'Project Gutenberg #59')}
            </blockquote>
            <p>
              {refLink('pascaline-1642', 'Blaise Pascal (1642)')} delegated arithmetic to brass gears via the Pascaline. {refLink('hobbes-1651', 'Thomas Hobbes (1651)')} went further in <em>Leviathan</em> Ch. 5:
            </p>
            <blockquote className="border-s-4 px-5 py-3 font-editorial italic" style={{ borderColor: 'var(--accent)', backgroundColor: 'var(--surface-alt)', color: 'var(--ink)' }}>
              &ldquo;When a man Reasoneth, hee does nothing else but conceive a summe totall, from Addition of parcels; or conceive a Remainder, from Substraction of one summe from another...&rdquo;
            </blockquote>
            <p>
              {refLink('leibniz-1666', 'Gottfried Wilhelm Leibniz (1666)')} fused Llull’s combinatorics with algebra, constructed the <strong>Stepped Reckoner</strong>, advanced <strong>binary arithmetic</strong>, and proposed a universal language (<em>characteristica universalis</em>) and reasoning calculus (<em>calculus ratiocinator</em>):
            </p>
            <blockquote className="border-s-4 px-5 py-3 font-editorial italic" style={{ borderColor: 'var(--accent-2)', backgroundColor: 'var(--surface-alt)', color: 'var(--ink)' }}>
              &ldquo;If controversies were to arise, there would be no more need of disputation between two philosophers than between two accountants. For it would suffice to take their pencils in their hands... and say: &lsquo;Calculemus!&rsquo; [Let us calculate!]&rdquo;
            </blockquote>
            <p>
              Yet in {refLink('leibniz-mill-1714', 'Monadology §17 (1714)')}, Leibniz authored the classic consciousness critique: <em>&ldquo;Supposing that there were a machine so constructed as to think, feel, and have perception... we should only find on visiting it, pieces which push one against another, but never anything by which to explain a perception.&rdquo;</em>
            </p>
            <p>
              During the 18th century, mechanical calculators matured alongside formal probability. Posthumously communicated by <strong>Richard Price</strong> in <em>Philosophical Transactions</em>, {refLink('bayes-1763', 'Thomas Bayes (1763)')} established inverse probability (later generalized by <strong>Laplace</strong>, alongside <strong>least squares</strong> and <strong>Markov chains</strong>):
            </p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="P(H \mid D) = \frac{P(D \mid H)\, P(H)}{P(D)}" />
            </div>
            <p>
              In 1804, {refLink('jacquard-loom-1804', 'Joseph Marie Jacquard')} separated machinery from interchangeable punched cards. In the 1830s, {refLink('babbage-analytical', 'Charles Babbage')} moved past the single-purpose <strong>Difference Engine</strong> to design the general-purpose <strong>Analytical Engine</strong>:
            </p>
            <div className="overflow-x-auto border-y" style={{ borderColor: 'var(--border)' }}>
              <table className="archival-table text-sm">
                <thead>
                  <tr><th>Analytical Engine Component</th><th>Modern Computing Architecture</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>The Store</strong></td><td>Main Memory / RAM</td></tr>
                  <tr><td><strong>The Mill</strong></td><td>CPU / Arithmetic Logic Unit (ALU)</td></tr>
                  <tr><td><strong>Operation Cards</strong></td><td>Program Instructions / Opcodes</td></tr>
                  <tr><td><strong>Variable Cards</strong></td><td>Data References / Operands</td></tr>
                  <tr><td><strong>Conditional Operations</strong></td><td>Branching (<code>if / else</code>)</td></tr>
                  <tr><td><strong>Repetition</strong></td><td>Iteration &amp; Loops (<code>for / while</code>)</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Translating <strong>Luigi Menabrea</strong>’s memoir in <em>Taylor’s Scientific Memoirs</em> (Vol. 3, pp. <strong>666–731</strong>, 1843), {refLink('lovelace-1843', 'Ada Lovelace')} published <strong>Note G</strong>’s looped Bernoulli algorithm and <strong>Note A</strong>’s universal symbolic insight—<em>&ldquo;weaves algebraical patterns just as the Jacquard-loom weaves flowers and leaves&rdquo;</em>—while articulating &ldquo;Lady Lovelace’s Objection.&rdquo; {refLink('boole-1854', 'George Boole (1847 / 1854)')} algebraized binary logic (AND, OR, NOT), and {refLink('frege-1879', 'Gottlob Frege (1879)')} invented quantified first-order predicate logic:
            </p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="\forall x\,(\mathrm{Human}(x) \rightarrow \mathrm{Mortal}(x))" />
            </div>
          </section>
        )}

        {/* ============================================================
            CHAPTER IV: FORMAL FOUNDATIONS
           ============================================================ */}
        {show('foundations') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              Section IV &middot; 1931 – 1950
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              Formal Foundations: Computability, Switching, Neurons, Feedback &amp; Entropy
            </h3>
            <p>
              Answering David Hilbert’s <em>Entscheidungsproblem</em>, {refLink('godel-1931', 'Kurt Gödel (1931)')} proved incompleteness (<em>Monatshefte für Mathematik und Physik</em>), {refLink('church-1936', 'Alonzo Church (1936)')} created lambda calculus (<em>American Journal of Mathematics</em>), <strong>Emil Post</strong> independently developed formal production systems, and {refLink('turing-1936', 'Alan Turing (recd. May 28, 1936; pub. Jan 1, 1937)')} defined the Universal Turing Machine (<em>Proc. LMS</em> s2-42(1), pp. <strong>230–265</strong>; {extLink('https://doi.org/10.1112/plms/s2-42.1.230', 'DOI')}).
            </p>
            <p>
              In his 1937 MIT thesis (condensed in <em>Trans. AIEE</em> Vol. 57, pp. <strong>713–723</strong>, 1938), {refLink('shannon-1937', 'Claude Shannon')} wired Boolean algebra onto physical switching relays (and later pioneered early chess-playing machine research).
            </p>
            <p>
              In 1943, {refLink('mcculloch-pitts-1943', 'McCulloch & Pitts')} (<em>Bull. Math. Biophysics</em> 5, pp. <strong>115–133</strong>) modeled idealized neurons as binary threshold logic units. As <strong>Gualtiero Piccinini (2004)</strong> showed in <em>Synthese</em> 141(2), pp. 175–215 ({extLink('https://doi.org/10.1023/B:SYNT.0000043018.52445.3e', 'DOI')}), unlike Rosenblatt’s 1958 Perceptron, the 1943 model used <strong>unweighted</strong> excitatory inputs, an <strong>absolute inhibitory veto</strong>, and <strong>zero learning rule</strong>:
            </p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="y = \mathbf{1}\!\left[\left(\sum x_i^{\text{exc}} \ge \theta\right) \land \left(\sum x_j^{\text{inh}} = 0\right)\right]" />
            </div>
            <p>
              In 1948, {refLink('wiener-1948', 'Norbert Wiener')} founded <em>Cybernetics</em> around closed-loop feedback—exemplified by a <strong>5-step thermostat loop</strong>: (1) measure temperature &rarr; (2) compare against target &rarr; (3) activate/deactivate heating &rarr; (4) re-measure &rarr; (5) adjust behavior. The same year, {refLink('shannon-1948', 'Claude Shannon (July & Oct 1948)')} (<em>Bell System Tech. J.</em> 27, pp. <strong>379–423 &amp; 623–656</strong>) quantified bits, <strong>data compression</strong>, and entropy—the math behind LLM cross-entropy loss:
            </p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="H(X) = -\sum_{x} p(x)\log_2 p(x)" />
            </div>
            <p>
              Biologically grounded learning arrived in {refLink('hebb-1949', 'Donald Hebb (1949)')} (<em>The Organization of Behavior</em>). In October 1950, {refLink('turing-1950', 'Alan Turing')} (<em>Mind</em> LIX(236), pp. <strong>433–460</strong>; {extLink('https://doi.org/10.1093/mind/LIX.236.433', 'DOI')}) replaced &ldquo;Can machines think?&rdquo; with the Imitation Game, rebutted <strong>nine objections</strong> (incl. Lovelace, Gödel, consciousness), and proposed educating a <strong>child machine</strong> through experience, <strong>reward/punishment</strong>, and <strong>genetic / evolutionary</strong> search.
            </p>

            {/* Pre-1955 Seven Traditions Table */}
            <div className="overflow-x-auto border-y" style={{ borderColor: 'var(--border)' }}>
              <table className="archival-table text-xs">
                <thead><tr><th>Pre-1955 Research Tradition</th><th>Core Contribution</th></tr></thead>
                <tbody>
                  <tr><td><strong>Mathematical Logic</strong></td><td>Formal representations and inference</td></tr>
                  <tr><td><strong>Computability Theory</strong></td><td>Theoretical limits and universality of computation</td></tr>
                  <tr><td><strong>Programmable Computing</strong></td><td>Machines executing general stored instructions</td></tr>
                  <tr><td><strong>Neuroscience</strong></td><td>Models of neural information processing</td></tr>
                  <tr><td><strong>Cybernetics</strong></td><td>Feedback, control, and adaptation</td></tr>
                  <tr><td><strong>Information Theory</strong></td><td>Quantifying information, compression, and uncertainty</td></tr>
                  <tr><td><strong>Psychology</strong></td><td>Learning, perception, memory, and problem-solving</td></tr>
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ============================================================
            CHAPTER V: DARTMOUTH, SCHISM & WINTERS
           ============================================================ */}
        {show('classical') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              Section V &middot; 1951 – 1989
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              Dartmouth, The Great Schism, Two AI Winters &amp; Backpropagation
            </h3>
            <p>
              Following Marvin Minsky and <strong>Dean Edmonds</strong>’s 40-vacuum-tube maze solver {refLink('snarc-1951', 'SNARC (1951)')}, four researchers authored the {refLink('dartmouth-1955', 'Dartmouth Proposal (Aug 31, 1955)')} (reprinted in <em>AI Magazine</em> 27(4), Winter 2006):
            </p>
            <blockquote className="border-s-4 px-5 py-3 font-editorial text-[15px] italic" style={{ borderColor: 'var(--accent-2)', backgroundColor: 'var(--surface-alt)', color: 'var(--ink)' }}>
              &ldquo;We propose that a 2 month, 10 man study of artificial intelligence be carried out during the summer of 1956 at Dartmouth College in Hanover, New Hampshire. The study is to proceed on the basis of the conjecture that every aspect of learning or any other feature of intelligence can in principle be so precisely described that a machine can be made to simulate it. An attempt will be made to find how to make machines use language, form abstractions and concepts, solve kinds of problems now reserved for humans, and improve themselves. We think that a significant advance can be made in one or more of these problems if a carefully selected group of scientists work on it together for a summer.&rdquo;
              <span className="mt-2 block font-mono-archival text-[11px] not-italic" style={{ color: 'var(--ink-muted)' }}>
                J. McCarthy (Dartmouth) &middot; M. L. Minsky (Harvard) &middot; N. Rochester (IBM) &middot; C. E. Shannon (Bell Labs) — Aug 31, 1955
              </span>
            </blockquote>
            <p>
              Participants and associates included Allen Newell, Herbert Simon, Arthur Samuel, <strong>Ray Solomonoff</strong>, and <strong>Oliver Selfridge</strong>. Immediately, AI split into two paradigms:
            </p>
            <p>
              <strong>Symbolic AI (&ldquo;GOFAI&rdquo;):</strong> {refLink('logic-theorist-1956', 'Logic Theorist')} (Newell, Simon &amp; <strong>J. Cliff Shaw</strong>, RAND <strong>P-868</strong>, July 12, 1956; proved <strong>38 of the first 52 theorems</strong> in Ch. 2 of <em>Principia Mathematica</em>, followed by the 1959 <em>General Problem Solver</em>); {refLink('lisp-1958', 'Lisp')} (1958 / 1960 <em>CACM</em> 3(4), pp. <strong>184–195</strong>; <strong>S-expressions</strong>, <strong>universal <code>eval</code></strong>, garbage collection); {refLink('dendral-1965', 'DENDRAL')} (1965–1970s) &amp; <strong>MYCIN</strong>; {refLink('eliza-1966', 'ELIZA')} (1966 <em>CACM</em> 9(1), pp. <strong>36–45</strong>); and {refLink('shakey-1966', 'Shakey the Robot')} (1966–1972, <code>STRIPS</code>, <code>A*</code>).
            </p>
            <p>
              <strong>Connectionism &amp; Learning:</strong> {refLink('rosenblatt-1958', 'Frank Rosenblatt’s Perceptron')} (Nov. 1958, <em>Psych. Rev.</em> 65(6), pp. <strong>386–408</strong>) and {refLink('samuel-1959', 'Arthur Samuel’s checkers')} (1959, <em>IBM J. Res. Dev.</em> 3(3), pp. <strong>210–229</strong>):
            </p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="y = f\!\left(\sum_{i=1}^{n} w_i x_i + b\right) \qquad\text{Backprop:}\qquad \theta_{t+1} = \theta_t - \eta\, \nabla_\theta L(\theta_t)" />
            </div>
            <p>
              <strong>Two AI Winters:</strong> {refLink('minsky-papert-1969', 'Minsky & Papert’s Perceptrons (1969)')} proved single-layer XOR limits, and {refLink('lighthill-1973', 'Sir James Lighthill’s report (1973)')} diagnosed <em>combinatorial explosion</em>—triggering the <strong>First AI Winter (c. 1973–1980)</strong>. In 1980, {refLink('searle-chinese-room-1980', 'John Searle’s Chinese Room')} (<em>BBS</em> 3(3), pp. <strong>417–457</strong>) challenged syntax-as-understanding. Commercial expert systems like {refLink('xcon-1980', 'DEC XCON/R1 (1980–1987)')} sparked a boom alongside <strong>Japan’s Fifth Generation Project (1982)</strong> and specialized <strong>Lisp machines</strong>—before <strong>four structural limitations</strong> (expensive knowledge acquisition, brittleness, hard-to-maintain rule bases, limited generalization) triggered the <strong>Second AI Winter (c. 1987–1993)</strong>. Both downturns reflected five causes: computational limits, insufficient data, poor generalization, inflated predictions, and lab-to-product gaps.
            </p>
            <p>
              <strong>The Quiet Revival:</strong> {refLink('hopfield-1982', 'Hopfield networks (1982)')} (<em>PNAS</em> 79(8), pp. <strong>2554–2558</strong>), Hinton &amp; <strong>Terrence Sejnowski</strong>’s <strong>Boltzmann machines</strong>, and <strong>backpropagation</strong>—building on <strong>Seppo Linnainmaa (1970)</strong> and <strong>Paul Werbos’s <em>Beyond Regression</em> (1974)</strong>—culminated in {refLink('backprop-1986', 'Rumelhart, Hinton & Williams (Oct 9, 1986)')} (<em>Nature</em> 323, pp. <strong>533–536</strong>). Each training iteration runs seven steps: (1) supply input &rarr; (2) compute prediction &rarr; (3) compare to target &rarr; (4) compute error &rarr; (5) propagate gradients backward &rarr; (6) adjust parameters &rarr; (7) repeat. Soon after, {refLink('lecun-cnn-1989', 'Yann LeCun et al. (1989)')} (<em>Neural Computation</em> 1(4), pp. <strong>541–551</strong>) trained CNNs on handwritten ZIP codes.
            </p>
          </section>
        )}

        {/* ============================================================
            CHAPTER VI: STATISTICAL ML, DEEP LEARNING & 2026
           ============================================================ */}
        {show('modern') && (
          <section className="atlas-card space-y-4 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              Section VI &middot; 1997 – 2026
            </p>
            <h3 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
              Statistical ML, Deep Learning, Self-Attention &amp; Frontier Reasoning
            </h3>
            <p>
              During the 1990s and 2000s, AI pivoted toward <strong>statistical machine learning</strong>: <strong>Bayesian networks</strong> (championed by <strong>Judea Pearl</strong>), <strong>Hidden Markov Models (HMMs)</strong>, <strong>Support Vector Machines (SVMs)</strong>, <strong>Decision Trees</strong>, <strong>Random Forests</strong>, <strong>Ensemble Learning</strong>, <strong>Statistical NLP</strong>, and reinforcement learning. Instead of hand-writing a spam filter rule (<code>IF email contains suspicious phrase AND sender is unknown THEN spam</code>), statistical learners estimate feature-to-class relationships directly from labeled examples.
            </p>
            <p>
              On <strong>May 11, 1997</strong>, {refLink('deep-blue-1997', 'IBM Deep Blue')} defeated Garry Kasparov <strong>3.5–2.5 (2 wins, 1 loss, 3 draws)</strong> (Campbell, Hoane &amp; Hsu, <em>Artificial Intelligence</em> 134(1–2), pp. <strong>57–83</strong>, 2002), while {refLink('lstm-1997', 'LSTM (1997)')} (<em>Neural Computation</em> 9(8), pp. <strong>1735–1780</strong>) substantially mitigated vanishing gradients and {refLink('imagenet-2009', 'ImageNet (2009)')} supplied web-scale labeled images.
            </p>
            <p>
              Prior to deep learning, vision required painstaking manual <strong>feature engineering</strong> (e.g., hand-designing edge cues to detect a cat). {refLink('alexnet-2012', 'AlexNet (2012)')}—<strong>~60M parameters, 650,000 neurons</strong>, 5 conv + 3 FC layers—slashed top-5 ImageNet error to <strong>15.3% vs. 26.2%</strong>, proving neural networks learn representations directly from data once math, data, and GPUs align. {refLink('word2vec-2013', 'Word2Vec (2013)')} mapped words into continuous vectors <MathFormula tex="w \in \mathbb{R}^d" />, and {refLink('alphago-2016', 'AlphaGo (2016)')} defeated 18-time champion <strong>Lee Sedol</strong>.
            </p>
            <p>
              In June 2017, <strong>Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, and Illia Polosukhin</strong> published {refLink('transformer-2017', 'Attention Is All You Need')} (<em>NeurIPS 30</em>, pp. <strong>5998–6008</strong>; building on Bahdanau 2014; {extLink('https://doi.org/10.48550/arXiv.1706.03762', 'DOI')}):
            </p>
            <div className="atlas-card p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
              <MathFormula display tex="\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\!\left(\frac{QK^T}{\sqrt{d_k}}\right)V" />
            </div>
            <p>
              {refLink('gpt1-bert-2018', 'GPT-1 (Radford et al. 2018) & BERT (Devlin et al. 2018)')} [{extLink('https://arxiv.org/abs/1810.04805', 'arXiv:1810.04805')}] established the <strong>four-stage LLM pipeline</strong>: (1) <em>Pretraining</em> &rarr; (2) <em>Fine-tuning</em> &rarr; (3) <em>Instruction tuning</em> &rarr; (4) <em>Preference optimization</em>. Crucially, modern generative LLMs are <strong>not a database of pre-written answers</strong>: at inference time, they sample distributions over possible next tokens across learned parameters—now generating <em>natural language, computer code, images, audio, video, structured data, mathematical proofs, and multimodal outputs</em>.
            </p>
            <p>
              {refLink('gpt3-2020', 'GPT-3 (175B, May 2020)')} demonstrated few-shot in-context learning (translating, writing code, summarizing, answering questions, and recognizing patterns via prompts); {refLink('alphafold-2021', 'AlphaFold 2 (July 2021)')} (<em>Nature</em> 596, pp. <strong>583–589</strong>) achieved near-experimental benchmark accuracy on many monomeric protein structures (though not replacing experimental determination for dynamics, ensembles, or all complexes); and {refLink('instructgpt-2022', 'InstructGPT/RLHF (Mar 2022)')} [{extLink('https://arxiv.org/abs/2203.02155', 'arXiv:2203.02155')}] &amp; {extLink('https://openai.com/index/chatgpt/', 'ChatGPT (Nov 30, 2022)')} brought conversational AI to the global public. In 2024, {refLink('openai-o1-2024', 'OpenAI o1 (Sept 12, 2024)')} ({extLink('https://openai.com/index/learning-to-reason-with-llms/', 'technical overview')}) scaled test-time reasoning, while the {refLink('nobels-2024', '2024 Nobel Prizes')} honored Hopfield &amp; Hinton ({extLink('https://www.nobelprize.org/prizes/physics/2024/summary/', 'Physics')}) and Hassabis, Jumper &amp; <strong>David Baker</strong> ({extLink('https://www.nobelprize.org/prizes/chemistry/2024/summary/', 'Chemistry')}). On <strong>September 18, 2025</strong>, DeepSeek-AI (corr. <strong>Wenfeng Liang</strong>) published {refLink('deepseek-r1-2025', 'DeepSeek-R1-Zero & R1')} in <em>Nature</em> Vol. 645, <strong>Issue 8081</strong>, pp. <strong>633–638</strong>—distinguishing R1-Zero (pure RL from base model without prior SFT) from R1 (cold-start SFT, reasoning RL, rejection sampling with SFT, and final general RL).
            </p>
            <p>
              <strong>Established on August 26, 2025</strong> under {refLink('un-ai-panel-2026', 'UN Resolution A/RES/79/325')}, the UN General Assembly formally <strong>appointed the 40-member Independent International Scientific Panel on AI on February 12, 2026</strong> (3-year personal-capacity terms alongside the Global Dialogue on AI Governance; Co-Chairs Yoshua Bengio and Maria Ressa elected March 3, 2026). Simultaneously, {refLink('frontier-2026', 'Stanford HAI’s 2026 AI Index Report (April 2026)')} ({extLink('https://arxiv.org/abs/2606.15708', 'arXiv:2606.15708')}) documented: <strong>88%</strong> organizational adoption, <strong>~53%</strong> GenAI population adoption within three years (faster than early PC/internet curves; <strong>4 in 5 university students</strong> use GenAI regularly), <strong>&gt;90%</strong> of notable frontier models from industry (<strong>~59 U.S. vs. ~35 China</strong>), a <strong>2.7%</strong> U.S.–China benchmark gap by March 2026 (with <strong>Anthropic, xAI, Google, OpenAI, Alibaba, and DeepSeek</strong> tightly clustered), <strong>$285.9B U.S. vs. $12.4B China</strong> in 2025 private investment (<strong>$581.7B global corporate</strong>), <strong>69.7%</strong> China AI patent share, and a &ldquo;jagged frontier&rdquo; where <strong>SWE-bench Verified</strong> coding nears saturation while models still misread <strong>analog clocks</strong>.
            </p>
          </section>
        )}

        {/* ============================================================
            CHAPTER VII: PIONEERS, LADDER, MATRIX & CODA
           ============================================================ */}
        {show('coda') && (
          <section className="atlas-card space-y-6 p-6 sm:p-8">
            <p className="font-mono-archival text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--accent)' }}>
              Coda &middot; Pioneers, Progression &amp; Recurring Tensions
            </p>

            {/* Fathers of AI & Deep Learning Nuance */}
            <div className="space-y-3">
              <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
                Who Are the &ldquo;Fathers of AI&rdquo; and Deep Learning?
              </h3>
              <div className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
                <div className="atlas-card p-3.5" style={{ backgroundColor: 'var(--surface-alt)' }}><strong>John McCarthy</strong><p className="mt-1 text-xs">Coined “Artificial Intelligence” (1955), led Dartmouth (1956), and created Lisp.</p></div>
                <div className="atlas-card p-3.5" style={{ backgroundColor: 'var(--surface-alt)' }}><strong>Alan Turing</strong><p className="mt-1 text-xs">Theoretical founder of universal computation (1936) and machine intelligence (1950).</p></div>
                <div className="atlas-card p-3.5" style={{ backgroundColor: 'var(--surface-alt)' }}><strong>Marvin Minsky</strong><p className="mt-1 text-xs">Co-founder of AI spanning SNARC, symbolic cognition, and the 1969 Perceptron critique.</p></div>
                <div className="atlas-card p-3.5" style={{ backgroundColor: 'var(--surface-alt)' }}><strong>McCulloch &amp; Pitts</strong><p className="mt-1 text-xs">Pioneered the mathematical binary logical neuron (1943).</p></div>
                <div className="atlas-card p-3.5" style={{ backgroundColor: 'var(--surface-alt)' }}><strong>Geoffrey Hinton</strong><p className="mt-1 text-xs">Backpropagation (1986), Boltzmann machines, AlexNet (2012), 2024 Physics Nobel.</p></div>
                <div className="atlas-card p-3.5" style={{ backgroundColor: 'var(--surface-alt)' }}><strong>Yann LeCun &amp; Yoshua Bengio</strong><p className="mt-1 text-xs">CNNs (1989) &amp; representation learning—core pillars of the modern deep learning revival.</p></div>
              </div>
            </div>

            {/* Conceptual Progression Ladder */}
            <div className="atlas-card p-4 text-center font-mono-archival text-xs" style={{ backgroundColor: 'var(--surface-alt)', color: 'var(--ink)' }}>
              Philosophical Inquiry &rarr; Formal Math &amp; Logic &rarr; Computational Theory &rarr; Symbolic Reasoning &rarr; Neural Learning &rarr; <strong>Modern AI (1956 &middot; 2012 &middot; 2017 &middot; 2025–26)</strong>
            </div>

            <blockquote className="border-s-4 px-5 py-3 font-editorial text-[16px] italic" style={{ borderColor: 'var(--accent)', backgroundColor: 'var(--surface-alt)', color: 'var(--ink)' }}>
              &ldquo;Classical AI largely tried to tell the machine how to act intelligently; deep learning builds the conditions for the machine to extract intelligent patterns from data itself.&rdquo;
            </blockquote>

            <ol className="list-decimal space-y-3 ps-5 text-sm">
              <li><strong>Formal Rules vs. Learned Patterns:</strong> Deduction (Pāṇini, Aristotle, Llull, GOFAI) alternated with statistical association (Bayes, Hebb, Rosenblatt, Deep Learning)—now reuniting in verifiable-reward reasoning.</li>
              <li><strong>Simulation vs. Genuine Mind:</strong> Yan Shi, <em>Sanhedrin 65b</em>, Descartes, Leibniz’s mill (1714), Lovelace (1843), Turing (1950), ELIZA (1966), and Searle’s Chinese Room (1980) keep re-asking the same question.</li>
              <li><strong>Ideas Precede Hardware &amp; Data:</strong> Formal grammatical systems existed ~2,400 years before modern compiler theory; Boolean algebra waited 83 years for relays; backpropagation waited 26 years for ImageNet and GPUs. AI leaps forward when <em>math, data, algorithms, energy, and compute</em> align.</li>
            </ol>
          </section>
        )}
      </article>
    </div>
  );
}
