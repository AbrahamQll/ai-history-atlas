> **⚠️ SUPERSEDED ARCHIVAL DRAFT — DO NOT CITE AS CURRENT**
>
> This file is an **earlier English research draft** preserved strictly for archival transparency. It contains known factual errors and omissions—including an unverified birth year (`1136`) for al-Jazarī, conflating the Banū Mūsā `~100` device count with al-Jazarī's `50` devices, displaying Rosenblatt's weighted perceptron formula for McCulloch–Pitts (1943), temporary `images.openai.com` reference URLs, and missing non-Western intellectual traditions.
>
> For the current consolidated and corrected research document, see [`research000.md`](./research000.md) and the live site data under [`src/data/`](./src/data/) and [`src/i18n/events/`](./src/i18n/events/).

---

# **The historical origins of Artificial Intelligence: From ancient automata to modern intelligent machines**

A historical, philosophical, mathematical and technological reconstruction

The history of Artificial Intelligence (AI) does not begin with ChatGPT, Alan Turing, computers, or even the invention of electronic circuits.

Its intellectual origins are considerably older. They emerge from several independent but eventually converging human ambitions:

1. **The philosophical ambition:** To understand what intelligence, reasoning, knowledge, and thought actually are.
2. **The mathematical ambition:** To express reasoning and logical inference through formal systems.
3. **The mechanical ambition:** To construct machines capable of performing operations traditionally associated with human intelligence.
4. **The computational ambition:** To establish whether a machine can execute general procedures for solving problems.
5. **The neurological ambition:** To understand whether cognition can be explained through networks of relatively simple computational units.
6. **The scientific ambition:** To create artificial systems that learn, reason, perceive, communicate, and act autonomously.

These developments did not originate from one person or one invention. They developed independently over centuries, eventually converging into what we now call Artificial Intelligence.

There is an important historical distinction:

**The intellectual roots of AI are thousands of years old, its mathematical foundations largely developed between the seventeenth and twentieth centuries, its computational foundations emerged during the twentieth century, and AI became a formally recognized scientific discipline in 1956.**

To understand its actual origins, we need to reconstruct the history chronologically rather than simply repeat the conventional story that AI began at the Dartmouth Conference.

## **1. Antiquity: The earliest roots of artificial intelligence**

Approximately 800 BCE – 300 BCE

### **1.1. The ancient Greek conception of artificial beings**

[Attischer rotfiguriger Volutenkrater, der den Tod des bronzenen Riesen Talos darstellt](https://images.openai.com/static-rsc-4/FASp5P0_ZYTQ5yeMiX4Yw0uXLyA_ddOqrCNKpvTilwor1kglLVpPctZBq3b2AlTAYw9mrdrlQ3VpgTgYa1hDInqZUvaO4nuIEnQNMrj_VEQNB7TrBvGNYlgZboZtV2-OhYPv7cZeg5nNj88CaEkFEPuKM7XBcwf3xB-cSJfbCSI?purpose=inline)

[L’artialisation des sons de la nature dans les sanctuaires à automates d’Alexandrie, du iiie s. av. J.-C. au ier s. apr. J.-C.](https://images.openai.com/static-rsc-4/fyyFM1BeZtBJBb_p-NYFEksbGFzxL0yFHteHjRng3sxFGReqbEPJWsio9iEf-B_1SI39PuTFFJy5Rsvi5KZBvq7QutWTszdye7rp3yiy6r0aIHOeJO_W1W0AIIVmuKzNdFNtpcFaMhRbQNRoSlw_OSqoAyCYIKmfJ2WrYXaJdoI?purpose=inline)

[Los Autómatas de Hefesto: la Inteligencia Artificial en la mitología griega](https://images.openai.com/static-rsc-4/rEiL0obNOc6azWsQ-GA1lR7Hq6O16akLpmzMc5EyH7zAAjGGHBgvayNpsFcp24L0TgUtvGaDEOz0VoagfhAo48PHmY_psifHi3jA7FcJDDuR6dWs6jpRqM43ih4devfVD8pF8co3ZpqRH4zCqcK8LKOakiHgzWsH7sNuIs1z_3Q?purpose=inline)

11

One of the earliest recorded expressions of the idea of artificial beings appears in ancient Greek mythology.

In Homer's *Iliad*, Hephaestus, the divine blacksmith, creates mechanical servants.

In Book XVIII, Hephaestus constructs golden attendants who assist him. They are described as possessing attributes resembling intelligence: the ability to move, understand, and perform tasks.

Another famous example is Talos, a gigantic bronze guardian associated with Crete.

These stories are not evidence of actual intelligent machines. Their historical significance is conceptual: they demonstrate that the idea of manufacturing artificial entities that perform human-like functions existed in the ancient imagination.

The distinction is important:

- An automaton performs predetermined mechanical operations.
- An intelligent system must, in some meaningful sense, select actions, reason, adapt, or solve problems.

Ancient mythology explored the former as a possibility and occasionally imagined characteristics of the latter.

### **1.2. Aristotle: The formalization of reasoning**

[Aristoteles - Kunstwerke - Kunsthistorisches Museum - KHM.at](https://images.openai.com/static-rsc-4/wv7L8-cOdjmjAqTmb1AnDfVNlWNG5-QxzcTPHAajLCWeaVrBoEgXMTnNyMZ2xN3-AhObyR8p7xHO_6fmJ614clNJ5tiGkLs3rZ5QwhGkQYb5B5Q6vfMl_nvERzQTUJmXPoYAlQpk_A3PLhR1f2EEcdHASIicLOnHf5jtYRDP1bw?purpose=inline)

**Aristotle (384–322 BCE)**

One of the most important intellectual predecessors of computational reasoning.

Aristotle's contribution is much more substantial than the mythological examples.

In his logical works, particularly *Prior Analytics*, he systematically developed syllogistic logic.

A syllogism is a structured form of deductive reasoning.

Consider:

1. All humans are mortal.
2. Socrates is human.
3. Therefore, Socrates is mortal.

What makes this important to AI?

Aristotle demonstrated that certain forms of reasoning can be represented as formal structures. The validity of an inference can be evaluated according to its logical form rather than the personality, intentions, or intelligence of the person performing it.

This is an early precursor to symbolic AI.

In contemporary computational terminology, we can interpret the syllogism as:

- Premises: input.
- Inference rules: computation.
- Conclusion: output.

This is an analogy, not a claim that Aristotle invented computation or AI.

His broader achievement was establishing an intellectual tradition in which reasoning itself became an object of systematic analysis.

The original historical source is Aristotle's *Prior Analytics*, preserved in the Aristotelian corpus.

For historical context, see the Stanford Encyclopedia of Philosophy's examination of ancient logic.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://plato.stanford.edu\&sz=32)

Stanford Encyclopedia of Philosophy



### **1.3. Why Aristotle matters to modern AI**

The central problem Aristotle helped establish was:

**Can reasoning be reduced to a collection of formal rules?**

This question survives in modern AI.

For example, consider a rule-based diagnostic system:

```
IF fever = true
AND cough = true
AND test_result = positive
THEN diagnosis_candidate = infection
```

The underlying principle is not identical to Aristotelian syllogistics, but the intellectual continuity is recognizable: conclusions can be derived from structured premises using explicit rules.

Modern logic programming, theorem proving, expert systems, and symbolic reasoning all inherit aspects of this tradition.

## **2. The medieval period: Mechanical knowledge and artificial beings**

Approximately 800–1500 CE

The next important development was not necessarily the construction of intelligent machines. It was the increasing sophistication of mechanical engineering.

[Farrukh ibn \`Abd al-Latif - "The Elephant Clock", Folio from a Book of the Knowledge of Ingenious Mechanical Devices by al-Jazari - The Metropolitan Museum of Art](https://images.openai.com/static-rsc-4/l1NLcSRB28tE7obEUuxs08-BG2SX9FkqZ1DuiYJdJ-o5ero26lU_1qvepySGHTMrJXZyiAU6hrqO_Z9-9QKETxVzqraRyM1iXfBOSuqFSVSOOZGVYOsiDOpZHK2burbPGxB61XZnKEqDZpUffQVvNR7vnglC7-Xw5hGZwMx3k2E?purpose=inline)

[Automatische hydraulische Orgel der Banū Mūsā ibn Shākir | ZKM](https://images.openai.com/static-rsc-4/rAFfFrMvbIC15_3BUXrBRl__hYtTjzuYLywWtly5t18pCn5YdtrxxiZBPVmVL-b6zxYzKNjhtPle3A7Rx96eQ_W7g3Yb0UgJHDxfaSiEB8sTuBFDpSulNMunvKWxRC3VSdVWMx_WNfj12vXMJMKfvI7S_wm8X6sD87KvNFjzzC8?purpose=inline)

[THE ISTANBUL JAZARI MUSEUM - Tour Guide Application](https://images.openai.com/static-rsc-4/vrWwuSpw-BAIhD3DxCIamcT8XinysEl4Ahu8DfqPCcEzBBA57EYWPaLIdKt8DrhIKmJcemXoL0drVvdCx_2CfjoYSxrZvVkUXG79-Z9XBElI90QYGi_YS-qqF_SJUxbouc7GNiqR7t-THbZcYyrbCqKb5ddgDOGWqBEjmvquAuI?purpose=inline)

12

### **2.1. Ismail al-Jazari (1136–1206)**

Ismail al-Jazari was a Muslim engineer who worked in the Artuqid court in the region of modern-day Turkey.

His work, *The Book of Knowledge of Ingenious Mechanical Devices*, completed in 1206, documented numerous mechanical inventions.

Among his designs were:

- Water clocks.
- Mechanical servants.
- Automated fountains.
- Mechanical musicians.
- Water-powered mechanisms.
- Sophisticated gear and cam systems.

One particularly interesting category involved mechanical musical devices.

Certain mechanisms could produce sequences of actions through the arrangement of components such as cams and pegs.

These are significant because they demonstrate that machines could be designed to execute relatively elaborate sequences of operations without requiring a human operator to control every individual movement.

However, these machines did not learn or reason in the contemporary AI sense.

Their relevance is mechanical and engineering-related: they helped develop the idea that complex behavior could emerge from carefully designed mechanical arrangements.

### **2.2. The distinction between automation and intelligence**

This distinction becomes increasingly important throughout AI history.

A machine that performs a predetermined sequence is automated.

A machine that selects a response based on its observations and an internal representation of the problem moves closer to what we now consider intelligent behavior.

The medieval mechanical tradition contributed to the first category, while later mathematics and computation would make the second increasingly achievable.

## **3. The seventeenth century: The mathematical dream of mechanized reasoning**

Approximately 1600–1700

This is where the intellectual history of AI becomes considerably more concrete.

The crucial development was a shift from building machines that perform physical tasks to imagining machines that perform intellectual operations.

Three thinkers are particularly important.

### **3.1. Blaise Pascal (1623–1662)**

[Blaise Pascal (1623-1662) -   Louvre site des collections](https://images.openai.com/static-rsc-4/HGyPe2LYJuOB4jgM2xVFmdndvT-ftLx1YZxbAmCiml-2NZRd6YvH50japvGQUTfdR8bhavDli15MuHbv8Q9Hl8bKio2XV4LZy3E2mkuhFb6vewWpGE0N0jnbIqll3t6Wznmsvn9Mq69KQOAdZ1fmx8O8ijPdLNKPak2dvwOkP-I?purpose=inline)

**Blaise Pascal**

French mathematician, physicist, and philosopher.

In 1642, Pascal developed the Pascaline, a mechanical calculating machine.

[Sale of 17th-Century Pascal Invention Halted Over Cultural Heritage Concerns](https://images.openai.com/static-rsc-4/vAWPanL4DhmrCzb9Bli2Xq71m566DYtUI33ZvJ6qh6mgGdhxV3_3nC5u1CBaXHdj49YdNQ8JMRmEEncJYAsxKsTOTls9LslxuNAmufQyyFuw2z5jQyipuUgo_E37VVaRDPKSvbLayN8fUXySvh0sGZoII07xkuPF-x38gWBj1NA?purpose=inline)

[Bienvenue à l'accueil du MuAM | Musée des Arts et Métiers](https://images.openai.com/static-rsc-4/z4ABhXs8FWanglLZLOuIaZaiq74OLzg2221AmoyQhLgv50OU4SQKtuSEz-afw-YLQmT2ySQKZfZDQvR5ePEbLdu0c-mGwV1LFl4-HoBdsagl_RYffWHGHBaluvz5R0jkBpoDOvtUuaOvvyn5hGdNmb0YC6ma5Llq9Ebxxw9O438?purpose=inline)

[File:Machine a Calculer Blaise Pascale 1642 - Musée des arts et métiers.jpg - Wikimedia Commons](https://images.openai.com/static-rsc-4/KpFT7w-JQrKp-24thzVR0nJkn5_umlT51oL4pdtS0ZMMVDh-df76s2lyLnqVslxSQhNdD41Pdi34ceESoC6KS8pIebzialErq1oQI0NIZx15V6VjQ335ECyJghb5N3SL0TE5aRBP47HWzSn9VglI_ScS1_U-W848dapXQKjXHOQ?purpose=inline)

11

The Pascaline could perform arithmetic operations, particularly addition and subtraction, through mechanical arrangements of gears and wheels.

Its importance lies in a fundamental principle:

**A cognitive operation that humans perform mentally can sometimes be transferred to a physical mechanism.**

Pascal did not create an AI system. He created an early mechanical calculator.

Nevertheless, he helped establish an important engineering precedent: intellectual work could be mechanized.

### **3.2. Gottfried Wilhelm Leibniz (1646–1716)**

[What is Leibniz’s Theodicy, and Why Is There Evil in the World? | TheCollector](https://images.openai.com/static-rsc-4/JkoFa18AwqPEujleFUvv2TD3FzTQAwRJLbu4VvG3747UsdZe8G_A59uQzsO3Fm3C6I8qpaW1egsLfk9lxh5PRaAWadcMdDQr9s1cJPdks3dutyk1hDpkYbwdK-h4qJEkIZT8OANefcHXe2pyBHwYLMvbPBUs5eRf18eBRpBN3eE?purpose=inline)

**Gottfried Wilhelm Leibniz**

Perhaps the most important early philosophical predecessor of the idea of artificial reasoning.

Leibniz took the idea substantially further than Pascal.

He developed the Stepped Reckoner, a mechanical calculating device capable of performing more advanced arithmetic operations.

[Leibniz and the Mechanization of Thought | Think | Cambridge Core](https://images.openai.com/static-rsc-4/G6EzlwgoDAkWq9Hy6y4FkpEz3bCI-ZSvLKQGcTkq8Pj70G_pVOtEfJMlOTXNradQyGrZMrQNKJJESaOIvSoZjJLAWXOg5HVN5mKdKp1f1vBxdiiXKX-TWIhZtyOQ73EXkTXYxJMK5GqNv6oYPWo_snMQIo1gQLIOb28I4KYHse0?purpose=inline)

[cambridge.org](https://www.cambridge.org/core/journals/think/article/leibniz-and-the-mechanization-of-thought/FE77EDD8FCACDB496EAD87A683690083?utm_source=chatgpt.com)

However, his most consequential contribution to the intellectual origins of AI was philosophical and mathematical.

He envisioned two interconnected ideas:

**A. Characteristica Universalis**

A universal formal language in which concepts could be represented symbolically.

The objective was to develop a system capable of expressing knowledge in a precise, standardized manner.

Instead of relying on ambiguous natural language, propositions would be represented through formal symbols.

**B. Calculus Ratiocinator**

A formal procedure or calculus through which reasoning could be performed mechanically.

Leibniz imagined that disagreements between people could, in principle, be resolved through calculation.

His famous formulation is commonly expressed as:

*"Let us calculate."*

The underlying proposition was revolutionary:

If human reasoning can be represented in a formal symbolic language, then certain forms of reasoning might be performed mechanically.

This is one of the clearest philosophical ancestors of symbolic artificial intelligence.

It anticipates several concepts that would become central much later:

- Knowledge representation.
- Formal logic.
- Symbolic manipulation.
- Automated inference.
- Machine-assisted theorem proving.
- Computational representations of concepts.

There is an important qualification: Leibniz never completed a universal language or a general reasoning machine. His ideas were a research vision rather than a working implementation.

Nevertheless, his intellectual project established a remarkable connection between logic, mathematics, language, and mechanized reasoning.

### **3.3. Thomas Hobbes (1588–1679)**

[HOBBES, Thomas (1588-1679). Leviathan, or the Matter, Forme, and Power of a Common-Wealth Ecclesiasticall and Civill. London: Andrew Crooke, 1651.  | Christie's](https://images.openai.com/static-rsc-4/OugAC-GG_vkA6bXBJagen7-qbIpKJeqBQ0UGqdoQHPrVnHQ818GMhJsDhuQApdH_-bl2fdEuyRCfjVxIrgvRcMFAR3IEkhub9WmAHM7vCZuv_cuyccc1n3E4QeCGdl6iUBpyr9QWEwAzV9g_bLUPXFLIAqLlCncLgq6RrTsEBQ4?purpose=inline)

**Thomas Hobbes**

An important predecessor in the computational interpretation of thought.

In *Leviathan* (1651), Hobbes famously characterized reasoning as a form of calculation.

He argued that reasoning involves adding and subtracting consequences, concepts, and propositions.

His conception was not equivalent to modern computational cognition, but it represented an important philosophical step.

If reasoning is a process involving operations over representations, it becomes conceivable that some aspects of reasoning could be mechanized.

This is an intellectual connection between seventeenth-century philosophy and later computational theories of mind.

## **4. The eighteenth century: Mechanical computation becomes more sophisticated**

1700–1800

During this period, mechanical calculators developed further.

The critical historical trend was the gradual transition from simple mechanical arithmetic toward more general-purpose computational machinery.

But an important distinction must be maintained: a calculator is not a general computer, and neither is automatically an intelligent system.

The conceptual foundations were still being developed.

One important development was the emergence of formal mathematical treatments of reasoning, probability, and symbolic operations.

These would later become essential to AI.

## **5. The nineteenth century: The birth of programmable computing**

1800–1900

This is arguably the most important engineering transition before the twentieth-century emergence of AI.

For the first time, the possibility of a machine that could execute different computational procedures became a concrete engineering project.

### **5.1. Charles Babbage (1791–1871)**

[The Greatest Scientists of All Time – Ranked | Make Lists, Not War](https://images.openai.com/static-rsc-4/S4fMqbTqvGoEVH312Y3z0sOXXnYOEpdp8-1Ub_M6g248BnCCxckclfQAUl-cljS4EJn-xRjZrf9FH5WIS4Ynmjo37168SUUfhCen90IsUly6TO93paqhcgSZv_djXrDmTmu6NihBkztCtwQe3gVC89OqKWPTPIa-UjEgjznN26k?purpose=inline)

**Charles Babbage**

A foundational figure in the history of programmable computing.

[Babbage's Difference Engine No 2, 2002. | Science Museum Group Collection](https://images.openai.com/static-rsc-4/B_HdueJbDUdIJFTZCIUotY1FTrCyAOav_G-e7rUJiyRFFC5DfkT-iiRYn4ZRMip1bs4lkum2LBJqivJkX8BMLd-e4ttEEpZoBe3MFvO7zR4FvjqnjC-BdVBHjFvgz_KRGAIbQow6xeGZTnnSTl12V67B-iw5KkiJJS9ygOgoaxA?purpose=inline)

[Plan of the analytical engine, 1840.                     | Science Museum Shop](https://images.openai.com/static-rsc-4/7bDc1nEzsulXkB7EnMcDFvNd-22apCPbBd8wdY2MEXbCqkpKqZ-w9MrjWFZVh4Hmx6xNFc2ggWvrNU-MMz4eP_4aqfPkfOzWSxxjkDskcCi12vsXv15bXxYXXy_8eJrN7oKtUm_FKF6l6gFAYpwULXPgKy4iAI4B1eUDCn7Jat0?purpose=inline)

[File:Difference engine.JPG - Wikimedia Commons](https://images.openai.com/static-rsc-4/EaMApWg5xan0KCFnGsfs-7OC-Y3WWs3DrR-LnGYve2y6iq5epmmUhKTbMYOQJn766Ggov8eROCymyELDoPgfdaw5c0Kcpnx_WB5uQ77PjDnPtGSlReV_CMC9nzExojLeMetCyZLyEQ9_ZUN3D-9EqUrQMElznBMbmF3R22SVT-g?purpose=inline)

5

Babbage designed two historically significant machines.

**The Difference Engine**

Designed to automate the calculation of mathematical tables using the method of finite differences.

Its primary purpose was to eliminate human calculation errors in the production of numerical tables.

**The Analytical Engine**

This was much more consequential.

Conceived in the 1830s, the Analytical Engine was a proposed general-purpose mechanical computing machine.

Its architecture included concepts resembling those of modern computers:

| Babbage's concept      | Modern computing analogy       |
| ---------------------- | ------------------------------ |
| The Store              | Memory                         |
| The Mill               | Arithmetic and processing unit |
| Operation cards        | Instructions                   |
| Variable cards         | Data references                |
| Conditional operations | Conditional execution          |
| Repetition             | Iteration and loops            |

The Analytical Engine was never completed as a fully operational machine during Babbage's lifetime.

Nevertheless, its conceptual architecture was extraordinarily advanced.

Babbage was no longer simply designing a machine to calculate one particular mathematical function.

He was designing a machine that could perform different operations according to instructions.

This is a critical transition toward general-purpose computing.

### **5.2. Ada Lovelace (1815–1852)**

[Ada Lovelace: Die Erfinderin des ersten Computerprogramms - \[GEO\]](https://images.openai.com/static-rsc-4/5LIbE7xGJrxSnwR3gfOtUfDQRUR4ZWVX211_rcQxoglCLjLUe0epDp_pXMrP44L7Ma_zw8y7pa8ySfEDWuF7goFvvgbiSBE0Os7IBXgK11eM0hrTT2lsJFNKGnmI8IojzxVVsv_lqJIr_UWmWsXdUGZbQBVfGQTqcarK8-Z9bJM?purpose=inline)

**Ada Lovelace**

One of the earliest thinkers to articulate the broader possibilities and limitations of programmable machinery.

[How Ada Lovelace's notes on the Analytical Engine created the first computer program - BBC Science Focus Magazine](https://images.openai.com/static-rsc-4/Lijla-spf-0awukDawWN6sV_6_lK1xX78nDz7qFylAAtGwlIZEZRyj_n0ctrpw4syN7jYGUvfrc3LUjjF7el-p_CUUyYIInFjgkbH67xXYC-gyB_PnRp6QbaPf_frD_P-7rpZRodNWQMXWfyMBjyZOFDx50ZxAopUrXTYo67wMU?purpose=inline)

[sciencefocus.com](https://www.sciencefocus.com/future-technology/how-ada-lovelaces-notes-on-the-analytical-engine-created-the-first-computer-program?utm_source=chatgpt.com)

In 1843, Lovelace published extensive notes accompanying her translation of Luigi Menabrea's description of Babbage's Analytical Engine.

These notes are historically significant for two reasons.

First, they included a detailed procedure for calculating Bernoulli numbers using the proposed machine.

This is widely recognized as an early published computer program.

Second, Lovelace understood something much more fundamental.

She recognized that a sufficiently general machine could manipulate symbols representing things other than numbers, provided those things could be formally represented.

She considered the possibility of using the machine to manipulate musical relationships, for example.

However, she also identified an important limitation, now associated with what is called the *Lovelace objection*:

The Analytical Engine could execute operations specified by humans, but it did not independently originate its own ideas.

Her original 1843 publication is:

*Sketch of the Analytical Engine Invented by Charles Babbage*, translated and annotated by A. A. Lovelace.

It is a primary historical document and worth reading.

### **5.3. Why Babbage and Lovelace matter to AI**

The transition is now clear:

- Aristotle formalized aspects of reasoning.
- Leibniz imagined mechanized reasoning.
- Pascal mechanized arithmetic.
- Babbage designed a programmable general-purpose computational architecture.
- Lovelace explored how symbolic information beyond ordinary arithmetic might be processed.

These are distinct contributions, but together they form a major intellectual lineage leading toward modern AI.

## **6. The nineteenth century: Mathematical logic becomes the language of computation**

1847–1900

Another independent development was taking place: mathematicians were attempting to express logic through algebra.

This development would eventually become one of the most important mathematical foundations of digital computers.

### **6.1. George Boole (1815–1864)**

[File:George Boole.jpg - Wikimedia Commons](https://images.openai.com/static-rsc-4/xtPX6PxUFTbT2XoJDsopcw8rYshIFVQDZ8KsTFmP1alukfSuopbMzymaNA1635-3sD1pXfGbQRJYlfaQZVp8wlT_cpnRCJvv52KxwnM0fbmrb6rZsaHpdLWqjSYPrDqLXvxOF560PZvfKzp6-0vJZTTI-aPNUnJRJfTrISZo_aw?purpose=inline)

**George Boole**

Founder of what became known as Boolean algebra.

In 1847, Boole published *The Mathematical Analysis of Logic*.

In 1854, he published *An Investigation of the Laws of Thought*.

His central contribution was to demonstrate that logical relationships could be represented algebraically.

For example:

| Logical operation | Boolean representation |
| ----------------- | ---------------------- |
| AND               | \\(A \land B\\)        |
| OR                | \\(A \lor B\\)         |
| NOT               | \\(\neg A\\)           |

Boolean algebra became fundamental to digital circuit design.

Consider:

```
A = 1
B = 1

A AND B = 1
```

This is a simple logical operation, but combinations of such operations can construct complex digital circuits.

Modern processors, memory systems, digital logic, and computer architecture rely extensively on Boolean principles.

The connection to AI is indirect but essential:

AI requires computational machinery, and computational machinery depends on formal methods for representing and manipulating information.

Boole did not invent AI. He helped create part of the mathematical infrastructure that made digital computation possible.

### **6.2. Gottlob Frege (1848–1925)**

**Gottlob Frege**

A major architect of modern formal logic.

In 1879, Frege published *Begriffsschrift*.

This work introduced a powerful formal system for representing logical propositions, including quantification.

For example, consider:

\\[ \forall x \\; (Human(x) \rightarrow Mortal(x)) \\]

This expresses:

For every \\(x\\), if \\(x\\) is human, then \\(x\\) is mortal.

Compare this with natural-language reasoning.

Formal logic allows the relationships between concepts to be represented precisely and manipulated systematically.

Frege's work helped establish the logical foundations of:

- Predicate logic.
- Formal semantics.
- Mathematical foundations.
- Automated theorem proving.
- Knowledge representation.

### **6.3. The deeper connection**

The nineteenth century produced two important and increasingly interconnected developments:

**Mechanical computation:** How can machines manipulate symbols and execute instructions?

**Mathematical logic:** How can reasoning and propositions be expressed through formal symbolic systems?

AI would eventually require both.

A machine needs a computational substrate, but an AI system also needs representations and procedures for processing information.

## **7. The early twentieth century: Can intelligence be computed?**

1900–1940

By the beginning of the twentieth century, several foundational questions had become increasingly important:

- Can every mathematical problem be solved through a formal procedure?
- Can mathematical reasoning be reduced to symbolic operations?
- Is there a universal computational machine?
- Can the human brain be understood as an information-processing system?

These questions would lead directly toward modern computer science and AI.

### **7.1. David Hilbert and the Entscheidungsproblem**

[New Proofs Expand the Limits of What Cannot Be Known | WIRED](https://images.openai.com/static-rsc-4/V5di0kpdnIJ9Xh9v1ivEiEXGEG6EkWI3whlDYPmz8U5Xf3T6CO0wZOS9fZQYgjFs9zbQtHgK1X69DjJZXj9-eQp6iVKbLX9vce0cxXwl2do3UcOSdxcSP034fGBB315x5byacYE4tBJclwbvh-R3p5cCU3jOS-T3TLsqJHVazj8?purpose=inline)

**David Hilbert (1862–1943)**

A major figure in mathematical logic and the foundations of mathematics.

In the early twentieth century, Hilbert and other mathematicians pursued a program to establish rigorous foundations for mathematics.

One central question became known as the *Entscheidungsproblem*, or decision problem.

The question was essentially:

Could a general, mechanical procedure determine whether a given logical statement is provable?

This question was not originally about AI. It concerned the formal foundations of mathematics.

However, it had enormous implications for computation.

If reasoning could be formalized sufficiently, perhaps a machine could execute the procedure.

Two mathematicians independently produced foundational answers to related questions:

- Alonzo Church developed lambda calculus and established important limits on effective computation.
- Alan Turing developed the abstract computing machine that now bears his name.

### **7.2. Alan Turing (1912–1954): The theoretical foundation of modern computing**

[Alan Turing | Art UK](https://images.openai.com/static-rsc-4/JX8ISC5UyRGTiBC6IhgDby0Yrcwl1klcNxp_O0RhSlEDjrICEOnJTWdGminBKxRZBlJgHQRDSBikzdqfrZCWompZsFSg0QKWdEtEdsoKk5IzFeWbtczjh9b_DZkrY0I7faHe9sXnaI2ZzbVBcqOfuyturkyOZ6YInox_M0XPUG8?purpose=inline)

**Alan Turing**

One of the most consequential figures in the intellectual history of artificial intelligence.

[Why software is eating the world. How Alan Turing started the most… | by Dan Quine | Medium](https://images.openai.com/static-rsc-4/eqSYB6JMUIvrYExU1LcU8evAJo2Vv0OuIBpmOOFrIEs-WHoHtx2XNRyyuGaWVtGIdvK-Sf1ntyovQELfVTO0QLwPS9bP5o2WG8P6sNPod0ryzlSf5JsVhs-VQndwwx_0ipjOlBToKdGP-9CZs__yv73kKuHEpJ7EG5ka23MlCtY?purpose=inline)

[medium.com](https://medium.com/%40crowquine/why-software-is-eating-the-world-8f9defc2ff29?utm_source=chatgpt.com)

In 1936, Turing published:

*On Computable Numbers, with an Application to the Entscheidungsproblem.*

This is one of the most important papers in the history of computer science.

Turing introduced an abstract computational device now known as the Turing machine.

Its basic architecture consists of:

1. An indefinitely extendable tape containing symbols.
2. A read/write mechanism.
3. A finite collection of internal states.
4. A set of transition rules.
5. Instructions determining how the machine reads, writes, moves, and changes state.

The extraordinary insight was that sufficiently general computation could be described through a relatively simple formal machine.

Even more importantly, Turing described a universal machine: a machine capable of simulating other machines when supplied with their descriptions.

This is the theoretical foundation of general-purpose programmable computing.

Think about the implications.

A computer does not need to be physically redesigned for every new mathematical problem. Instead, it can execute different programs.

That distinction is fundamental to modern software and AI.

**Why this matters to AI:**

If intelligent behavior can be expressed as computational procedures, then a sufficiently general computational machine could, in principle, execute those procedures.

Turing did not establish that all human intelligence is computable. Nor did he demonstrate that a universal Turing machine automatically possesses intelligence.

He established a general mathematical framework for describing effective computation.

Original paper:

- [Turing's 1936 paper — original text (PDF)](https://cs.stanford.edu/people/trevisan/cs172-07/turing36.pdf?utm_source=chatgpt.com#page=1).
- [Stanford Encyclopedia of Philosophy — The Modern History of Computing](https://plato.stanford.edu/entries/computing-history/?utm_source=chatgpt.com).

### **7.3. Turing's 1950 paper: The direct intellectual bridge to AI**

[브런치](https://images.openai.com/static-rsc-4/VUPE94qZOAtisqtUvLWVb4qa8fyshf3KWNHJfpZmUGp1GNNRt0tqtWYkOCuse98O2g3ud4jXaPulJsWnzFJQTZrPSXX22hRQECh1qvINrLb2CVNxplP83gWrPiEE7F4cplJbpcvs_Btm_ExQJpZiBQ4TOvDCplKbd6uhpuFK9tQ?purpose=inline)

[brunch.co.kr](https://brunch.co.kr/%40rudaleeactc/51?utm_source=chatgpt.com)

In October 1950, Turing published another historically decisive paper:

*Computing Machinery and Intelligence.*

The opening question was:

> Can machines think?

Instead of attempting to define thinking philosophically, Turing proposed a different approach.

He introduced what became known as the **Imitation Game**, subsequently called the Turing Test.

The basic experiment involved a human interrogator communicating through text with two hidden participants:

- Another human.
- A machine.

The interrogator would attempt to distinguish between them.

If the machine could produce responses sufficiently convincing that the interrogator could not reliably distinguish it from the human, it would demonstrate a particular form of conversational performance.

This was not intended to establish that a machine possessed consciousness.

It was an operational proposal for discussing machine intelligence without requiring agreement on the metaphysical definition of thought.

Turing's paper went much further than the imitation game.

He discussed:

- Digital computers.
- Learning machines.
- Neural systems.
- The possibility of machines developing through experience.
- Genetic and evolutionary approaches.
- The limitations of machine intelligence.
- Objections to the possibility of thinking machines.

One particularly important idea was that instead of attempting to construct an adult-level intelligent machine directly, researchers might construct a comparatively simple learning system and educate it.

This is remarkably relevant to modern machine learning.

A modern neural network is not ordinarily programmed with a separate explicit rule for every possible response. Instead, its parameters are adjusted through training.

That general direction is consistent with Turing's early thinking about learning machines, although modern deep learning has developed through many subsequent discoveries.

**Original source:** Turing, A. M. (1950), *Computing Machinery and Intelligence*, Mind, 59(236), 433–460.

[Read the original 1950 publication at Oxford Academic](https://academic.oup.com/mind/article/LIX/236/433/986238?utm_source=chatgpt.com).&#x20;

[image](https://www.google.com/s2/favicons?domain=https://academic.oup.com\&sz=32)

OUP Academic+1



## **8. The 1940s: The emergence of neural computation and cybernetics**

1940–1950

This period is arguably as important as the work of Turing.

A second major intellectual lineage was developing independently of symbolic logic.

Rather than approaching intelligence as the manipulation of explicit symbols and rules, researchers began investigating whether intelligent behavior could emerge from networks of interconnected computational units.

This is the origin of the artificial neural network tradition.

### **8.1. Warren McCulloch and Walter Pitts (1943)**

[The First Neuron M-P Model  (1943)](https://images.openai.com/static-rsc-4/tDyNlfXbT7MjrnDHCHEc0WU4E6F3A1YNeaaCyaIy6X9qUphUMUwrcV8Uo06jiJOC69ty-63N1Vjb9dMarmqBAkEbS4yRQzrgTyQGWBAGA6A-F8fjkE4xaQU2yH-ZXIHw1XxLaSqdx50jTR7a040Y3vzoq78JJyUtCQmoFbiXlfk?purpose=inline)

[Walter Pitts by Photo (C) Estate Of Francis Bello / Science Photo Library](https://images.openai.com/static-rsc-4/5TYr5eXp4Tq-71pBci5eE0f_f64QZm_bzs06mfqAr7ZjWD61dYgEOfyHMm0BmMdGsVKvBwf_4ovRDTPJfPmK_8lHe-M6EVmignYdb6qQ4kijBfvYdmExWCA2Ec37sbq82hNCrDHKR7TrHk3YoQ3jEt-eq2l_Nq_euZwbdqq05CI?purpose=inline)

**Warren McCulloch** and **Walter Pitts** published a landmark paper in 1943:

*A Logical Calculus of the Ideas Immanent in Nervous Activity.*

[\[AI Story\] The decisive figures of artificial intelligence (2) Walter Fitz, the founder of deep learning](https://images.openai.com/static-rsc-4/BL4s21GvLxHjJYDwUshqSkYisrscmjigChWmTfNxIGV0xR4fnF3i33yEFnV-8RKMQJwnkvsZgtp6Sah211V2huwB5NPzhRw6e-LOywmVoWCIoYYXkywuPC1mejf4sTN8uK0xX1eK8p6sHDy2LCzUJ2icbmvIZL8ORvvWA7OrKh8?purpose=inline)

[letr.ai](https://www.letr.ai/en/blog/story-20211105-2?utm_source=chatgpt.com)

The paper proposed a mathematical model of neural activity.

Their fundamental insight was that neurons could be represented as simplified computational units.

A biological neuron receives signals from other neurons. Depending on its activation threshold and the signals it receives, it either produces an output or does not.

McCulloch and Pitts abstracted this behavior into a mathematical model.

A simplified representation looks like this:

\\[ y = \begin{cases} 1 & \text{if } \sum_i w_i x_i \geq \theta\\\ 0 & \text{otherwise} \end{cases} \\]

Where:

- \\(x_i\\) represents incoming signals.
- \\(w_i\\) represents connection weights.
- \\(\theta\\) represents an activation threshold.
- \\(y\\) represents the output.

Their original model was not identical to modern neural networks. In particular, it did not incorporate the full range of modern learning mechanisms.

Nevertheless, they demonstrated that networks of simplified neurons could implement logical operations.

This established a remarkable bridge between two previously distinct domains:

**Neuroscience and mathematical logic.**

Biological neural activity could be investigated through computational abstractions.

This is one of the foundational intellectual origins of artificial neural networks.

Original publication:

McCulloch, W. S., and Pitts, W. (1943). *A Logical Calculus of the Ideas Immanent in Nervous Activity*. Bulletin of Mathematical Biophysics, 5, 115–133.

[Read the original McCulloch–Pitts paper (PDF)](https://www.cs.cmu.edu/~cdm/resources/McCullochPitts1943.pdf?utm_source=chatgpt.com#page=4).&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.tandfonline.com\&sz=32)

Taylor & Francis Online+1



### **8.2. Norbert Wiener and cybernetics (1948)**

[Norbert Wiener Archives - cyberneticzoo.com](https://images.openai.com/static-rsc-4/KxZWi0RrRgTCcylDjPVAOXkd65QRfTiyTNb3lFob23WKbjmC3p2dQUK4GgyK3Fy90Z6FqTw_cOirygayy5onm5N1KkICnr0v-6L4EtzOdChMnWGgt7ERHD7GwZSUUCWpGj1VHlqUVZlK6bffxCSQvIeLbV2gTcDu0GLjKIgQNL4?purpose=inline)

**Norbert Wiener (1894–1964)**

Founder of the modern cybernetics movement.

[Item no longer available](https://images.openai.com/static-rsc-4/08nwmXqvekA3VIziTWJEv0DV9t0sF-xtApuHHOwBhVByiqLvlFZeD7-O1ryuKERQzhVoX6RN26l9A4V-rs8mSW8wnYfr-0XSW61sle5MvWn388w6cpZdsOvj743E1nZJzYCQtXH1GUFI6nTl8AizqD7aDV7tbBDf6_x0e-dzdRo?purpose=inline)

[abebooks.co.uk](https://www.abebooks.co.uk/first-edition/Cybernetics-Control-Communication-Animal-Machine-Wiener/30027268469/bd?utm_source=chatgpt.com)

In 1948, Wiener published *Cybernetics: Or Control and Communication in the Animal and the Machine*.

Cybernetics was an interdisciplinary attempt to understand control, communication, and feedback in biological and mechanical systems.

Its central concept was the feedback loop.

Consider a thermostat:

1. It measures the current temperature.
2. It compares the measurement with a desired temperature.
3. It activates or deactivates the heating system.
4. It measures the temperature again.
5. It adjusts its behavior accordingly.

This is a simple feedback-control system.

Wiener recognized that similar principles could help explain biological regulation, nervous systems, and machine behavior.

The relationship to AI is substantial.

Many intelligent systems operate through a continuous interaction between:

- Perception.
- Internal state.
- Decision-making.
- Action.
- Feedback.

Modern robotics, autonomous navigation, adaptive control, and reinforcement learning all involve concepts that overlap with this tradition.

However, cybernetics and AI are not interchangeable disciplines. Cybernetics studies broader principles of control and communication, while AI focuses on capabilities conventionally associated with intelligence.

### **8.3. Claude Shannon: Information becomes mathematical**

[Celebrating Claude Shannon - IEEE Spectrum](https://images.openai.com/static-rsc-4/kgq4DwwWEk79H0bjSdIFVU0ofvE2_b9gQ3DCnQ1YFUU4P3JJ-Nqm2vXP222uhtB_33KjToys4NnsEL5ard9izovNOtmVb9AvSsD6Zr827uDBu402S7SVK7Uy3Cl7xN78cw5jWkXxw6OUomRa435Vz8epUHDSVklIhgZYwEeOFS8?purpose=inline)

**Claude Shannon (1916–2001)**

Shannon's 1948 paper, *A Mathematical Theory of Communication*, established the mathematical foundations of information theory.

He developed a framework for quantifying information, uncertainty, and communication over channels.

One fundamental expression is Shannon entropy:

\\[ H(X)=-\sum_x p(x)\log_2 p(x) \\]

This measures the uncertainty associated with a random variable.

Why is this relevant?

Modern AI systems depend on the representation, transmission, transformation, and statistical analysis of information.

Information theory became deeply influential in:

- Machine learning.
- Neural networks.
- Statistical inference.
- Data compression.
- Natural language processing.
- Communication systems.

Shannon also investigated chess-playing machines and contributed directly to the intellectual environment in which AI emerged.

His participation in the Dartmouth proposal was not incidental: he was one of its four authors.

## **9. 1950–1955: AI begins to emerge as an experimental research discipline**

At this point, the essential foundations were available:

| Research tradition     | What it contributed                                    |
| ---------------------- | ------------------------------------------------------ |
| Mathematical logic     | Formal representations and inference                   |
| Computability theory   | The theoretical limits and capabilities of computation |
| Programmable computing | Machines capable of executing general instructions     |
| Neuroscience           | Models of neural information processing                |
| Cybernetics            | Feedback, control, and adaptation                      |
| Information theory     | Mathematical treatment of information and uncertainty  |
| Psychology             | Learning, perception, memory, and problem-solving      |

The next development was the practical combination of these ideas.

### **9.1. The Logic Theorist (1955–1956)**

[Digital Collections](https://images.openai.com/static-rsc-4/rnQ5B6gizi8ey3jNkvS7wN35vDccc9Qn2f8_68X6AJalX4Y3ZKdns5gUDF1fg5t65vmtG7t6oPeKoDY_bt7k4ycJsfMV_OWsfmk3nYsu4GUtJ2Px82WWKhApoboSIjsYr2A0JLq51KmbTXBL-OfAnAjUuX4tq02JHmjF44yEQbk?purpose=inline)

[Herbert A. Simon – Facts - NobelPrize.org](https://images.openai.com/static-rsc-4/iQ7gzUDvQpDN62Yxtmo76knWAIKq5rrC0oroAtj7o0xfUb6T9dKhl6YcU9Lol2Snowocc3D7AazEKjBEHotFncuEMmAzuIWcMSv5wT11RuazaqV1DD_4eoJ8YSIJJGIeCMxM6dn43CMuZXQbX9ppxDYPak3llH-rZ8LOdVWCWGs?purpose=inline)

Two particularly important researchers were:

- Allen Newell.
- Herbert A. Simon.

Together with programmer J. C. Shaw, they developed the Logic Theorist.

The program was designed to prove mathematical theorems in propositional logic.

It was capable of discovering proofs for a number of the theorems in *Principia Mathematica*, the influential mathematical logic work of Bertrand Russell and Alfred North Whitehead.

This was a major conceptual breakthrough.

Instead of merely calculating numbers, a computer could manipulate logical expressions and search for mathematical proofs.

The program used symbolic representations, inference rules, and heuristic search.

A heuristic is a strategy that helps identify promising approaches to solving a problem without exhaustively exploring every possibility.

This concept remains central to AI.

The Logic Theorist is often described as one of the first AI programs.

Importantly, it was developed before the famous Dartmouth summer research project, demonstrating that experimental AI research had already begun.

### **9.2. Arthur Samuel and machine learning**

[The games that helped AI evolve | IBM](https://images.openai.com/static-rsc-4/UzBD6uVE1GJy2oYmQqhKbqkYTv2WMvStu8DtcQPKN2CgioGeDm6jpco6aM0UMvSynKoPLXSdSQBS2k7rbegEb-6U90GBkRuBNNjNxWeWY7hznPZknX3PzXYVKPZ6y_OURZP7HiXqhftBa8mF9uyc8OfnbdFUOpPVbREmiGahFCQ?purpose=inline)

**Arthur Samuel**

Samuel began developing his checkers-playing program at IBM in the early 1950s.

His research is particularly important because it explored something different from traditional symbolic theorem proving.

Rather than simply programming every possible decision explicitly, Samuel investigated methods through which a program could improve its performance using experience.

In his 1959 paper, *Some Studies in Machine Learning Using the Game of Checkers*, he reported that a computer program could learn to play better than its programmer.

His work is an early landmark in practical machine learning.

The distinction between the two approaches is important:

- Logic Theorist: solve problems using explicitly represented knowledge and inference procedures.
- Samuel's checkers program: improve decision-making through learning mechanisms and experience.

Both approaches became major branches of AI.

Original publication:

[Arthur Samuel's original 1959 paper (PDF)](https://www.cs.virginia.edu/~evans/greatworks/samuel1959.pdf?utm_source=chatgpt.com#page=1).&#x20;

[image](https://www.google.com/s2/favicons?domain=https://ieeexplore.ieee.org\&sz=32)

IEEE Xplore+1



## **10. 1956: The formal birth of Artificial Intelligence**

Historical milestone

[The Meeting of the Minds That Launched AI - IEEE Spectrum](https://images.openai.com/static-rsc-4/bD5Yf62i_T5bZuW0NgSJZpN9bEorFNmk1_NOfHMu36ZNwpTIOE_keMMaXGUempqxesJROqhig7x4BAfz-pZTqotg1x39cM6HXMSVFasDCO3fXqDyAfeOZLzNgwcSJvLy0l3IG1h9LTMGT34qrsmlhSVMMJiWTgMYuuC0ZCJ-rq4?purpose=inline)

[Dartmouth, 1956 : la naissance de l'intelligence artificielle - Yahoo Actualités France](https://images.openai.com/static-rsc-4/7g-mVf3fdcFg62gSdG8JPJCBESVw1_KYf340nUM-d1wDpk3HWvt7sORcX1UsoW13nbAtkcR52cHs8jYIMPYL2jgbpP2QudZBG6nI1vLGdC8javSQ-20wSOYzmCLjJVlW0HkSLYZ4NRuBXcy5cWxZft3_ult_v37kUCPc53zVSfg?purpose=inline)

The year 1956 is conventionally considered the birth of AI as a formally named scientific research discipline.

The event was the Dartmouth Summer Research Project on Artificial Intelligence, held at Dartmouth College in Hanover, New Hampshire.

But there is an important historical detail that is often omitted.

The project was proposed in 1955, not 1956.

### **10.1. Who founded the research project?**

Four researchers authored the original proposal:

[John McCarthy | Stanford University School of Engineering](https://images.openai.com/static-rsc-4/H6enEJ7uNzVhdPvZzbzvszyBQbx5YTflg846drsH5dgIIziWQt9qQNX9q-j148ULcCsK6qDsbxfOJxoQYLN-cj0kTaPrKtBM6SfCfEXzpNNdlmZ0Z0YnLqq_URZzJYoYFdP5UtN8h5A0BKTd378UWiqzZZGoR7Fvlz_qnx2CUMI?purpose=inline)

**John McCarthy**

Dartmouth College

The researcher who introduced the name Artificial Intelligence.

[History of Information](https://images.openai.com/static-rsc-4/bRUmHd4ppb-pueziqT7md3zcV8_63mhSRh4WpT8FvIFqml7iveHqeSid5qd2wk7y9uj0b0hVO0RXTslCnF37tgQJD69MEN9Edk6annzeHSGDTTRuD9z0p0hPXVyqOTQWbe1wOniZ8wnLB6PgSW7qQa9T48mLKZeGiyhb_YC0EVY?purpose=inline)

**Marvin Minsky**

Harvard University

A major researcher in computational theories of intelligence.

[Born in New York, Nathaniel Rochester earned a Bachelor of Electrical Engineering from the University of Rochester before pursuing graduate studies that laid the groundwork for his entry into… | Stéphane Dalbera](https://images.openai.com/static-rsc-4/43qIjl-9o8aGbblrydlzKd-ST0MssdMNXn_M0eV91VPWQP1FGES54FuXUR9UWBguFbOBdsUhDEYmdsTGQOFrz-LyLFvuLRgz7s-RtU8BZVG04goRL86wzAMwWPNFKrkG1tGmISR8mTrq_RCZoAyuTqnpxDkZ4c8p6Y32lwjb_jI?purpose=inline)

**Nathaniel Rochester**

IBM Corporation

An important computing and engineering researcher.

[Celebrating Claude Shannon - IEEE Spectrum](https://images.openai.com/static-rsc-4/Tr8frpyaeAfe9BpAgWF4wwTBr4MyVpHk_cNJ4mYzPQocGIyDeMwiypPwu-MkSRWm1klNEAXZ56vPh4HMfIViC_NuUMHG3LrbrtWK0P7VtfPKbmteAj5pJWCLa6Khj3EmDqZ5h3uMWMDulET4vCJFvuVBh9gqIjto67gD6IspNpE?purpose=inline)

**Claude Shannon**

Bell Telephone Laboratories

The founder of information theory and a major contributor to computing.

### **10.2. The original proposal**

On August 31, 1955, these researchers submitted a document entitled:

*A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence.*

This is one of the most important original documents in AI history.

Its opening proposition was remarkably ambitious.

The authors proposed that every aspect of learning or any other feature of intelligence could, in principle, be described precisely enough for a machine to simulate it.

They proposed investigating how machines could:

- Use language.
- Form abstractions and concepts.
- Solve problems traditionally reserved for humans.
- Improve themselves.
- Exhibit forms of learning.
- Perform tasks associated with intelligent behavior.

Notice how closely these objectives resemble the broader ambitions of modern AI.

The document also identified an important engineering limitation: computers already had substantial computational capabilities, but researchers did not yet know how to program them to exploit those capabilities for intelligent behavior.

The original document is available here:

[READ THE ORIGINAL DARTMOUTH PROPOSAL — AUGUST 31, 1955 (PDF)](https://www-formal.stanford.edu/jmc/history/dartmouth.pdf?utm_source=chatgpt.com#page=1).

The published archival reproduction is also available through the AAAI's AI Magazine.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www-formal.stanford.edu\&sz=32)

www-formal.stanford.edu+2



### **10.3. Why was the name Artificial Intelligence selected?**

John McCarthy chose the term *Artificial Intelligence* for the proposal.

This was a significant naming decision.

Previously, related research was distributed across different academic disciplines:

- Automata theory.
- Cybernetics.
- Information theory.
- Mathematical logic.
- Computational neuroscience.
- Learning theory.
- Computer programming.

The term Artificial Intelligence helped establish a shared research identity around the ambition of constructing machines exhibiting intelligent behavior.

It was not the first time humans had imagined artificial intelligence.

It was the moment when the subject acquired a recognizable scientific name and a coordinated research agenda.

### **10.4. What happened at Dartmouth?**

The summer project brought together researchers interested in different aspects of machine intelligence.

Among the participants and associated researchers were:

- John McCarthy.
- Marvin Minsky.
- Claude Shannon.
- Nathaniel Rochester.
- Allen Newell.
- Herbert Simon.
- Arthur Samuel.
- Ray Solomonoff.
- Oliver Selfridge.

The meeting did not instantly produce modern AI.

Rather, it helped establish the intellectual and institutional identity of the field.

The Logic Theorist was among the most important demonstrations discussed in this early period.

The historical distinction is therefore:

**1955:** The term and research proposal were documented.

**1956:** The Dartmouth project took place and AI emerged as a recognized research discipline.

The Stanford Encyclopedia of Philosophy provides a useful scholarly account of this transition.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://plato.stanford.edu\&sz=32)

Stanford Encyclopedia of Philosophy



## **11. 1958–1980: The two major approaches to artificial intelligence**

Following Dartmouth, AI research developed along several distinct paths.

Two became particularly influential.

## **A. Symbolic AI**

[1st AI projects — Guillaume Lauzier](https://images.openai.com/static-rsc-4/7Kj0SyPB4bxXI3jgW2gFlywzQs1MH8GOBRhi_qoe95EAnGLXMxJKrEYmUlFvNRSSE_EehK1Ht4T6wgx8OcprMbPKWYiEFxFamshbl65CdmAZ4kaUc4kC0Z-un0GQ-gYf_6m71j1jTJCIHSN8RtK4U-2aPlqjuU1jHIOGxYaVmd8?purpose=inline)

[guillaumelauzier.com](https://guillaumelauzier.com/1st-ai-projects/?utm_source=chatgpt.com)

**The premise:** Intelligence can be constructed through explicit representations, rules, symbols, and logical operations.

Examples:

- Expert systems.
- Knowledge bases.
- Automated theorem proving.
- Search algorithms.
- Rule-based reasoning.

The basic idea is that a machine can reason by manipulating symbolic representations of the world.

## **B. Connectionism and neural networks**

[Etter 80 år har AI lært seg å spå fremtiden | Digi.no](https://images.openai.com/static-rsc-4/gEUxPURTawkgRLqTP0-C0aOG-7nIXLlUCdiW0P5HrMjny9BOJO7nNpm2RfoH-0P70ZopHMfl4VMx4iQmI6MzU4LGOOkNH-B8_lKKpDUmKjufpzdLdUv9BujYugnBJUECpWqSVdSs_L-2LKZ0oEkUacTC7u8EmfcYPBqLQAgfD7Q?purpose=inline)

[digi.no](https://www.digi.no/artikler/etter-80-ar-har-ai-laert-seg-a-spa-fremtiden/527645?utm_source=chatgpt.com)

**The premise:** Intelligent behavior can emerge from networks of interconnected computational units whose parameters can be adjusted.

Examples:

- Perceptrons.
- Artificial neural networks.
- Distributed representations.
- Neural learning.
- Deep learning, in its later development.

The basic idea is that a machine can learn patterns from examples rather than requiring every rule to be explicitly programmed.

### **11.1. Frank Rosenblatt and the Perceptron (1957–1958)**

[Data jabberwocky: Perceptron Model](https://images.openai.com/static-rsc-4/TS07ZTUC4dYOEvc__fEwBVVXMlRdIXlAnfIPQ5nuEQBrCSybwaZOhsamcNdWF2sLGwra1hXmw_txPkJuDNDqSOpLXaOcoSQt4vnzXi-CpDR1mAkGMkDetNrjNpFkzF7fguTzqcleoLdsN7qnTrKDleHg5WcpMOjuAWXMYHJ0R34?purpose=inline)

**Frank Rosenblatt (1928–1971)**

Rosenblatt developed the perceptron, an early learning system inspired by biological neurons.

In his 1958 paper, *The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain*, he described a model designed to investigate information storage, recognition, and learning.

The perceptron introduced an important idea:

A machine could adjust the strengths of its connections based on training examples.

A simplified perceptron computes:

\\[ y=f\left(\sum\_{i=1}^{n}w_ix_i+b\right) \\]

Where:

- \\(x_i\\): input features.
- \\(w_i\\): adjustable weights.
- \\(b\\): bias.
- \\(f\\): activation function.
- \\(y\\): output.

The significance is that the machine's behavior is not determined exclusively by a fixed list of manually written rules. Its parameters can be learned.

This is a fundamental principle of modern machine learning.

Original paper:

[Rosenblatt's 1958 paper — The Perceptron (PDF)](https://web.stanford.edu/class/psych209a/ReadingsByDate/01_30/Rosenblatt58Perceptron.pdf?utm_source=chatgpt.com#page=1).&#x20;

[image](https://www.google.com/s2/favicons?domain=https://pubmed.ncbi.nlm.nih.gov\&sz=32)

PubMed+1



### **11.2. The development of expert systems**

During the 1960s and 1970s, researchers increasingly explored systems capable of applying specialized knowledge to particular problems.

Examples included:

- DENDRAL, developed for chemical structure analysis.
- MYCIN, developed for medical diagnosis and treatment recommendations.

These systems relied heavily on explicit domain knowledge and inference rules.

Their historical importance is that they demonstrated how computers could perform sophisticated tasks within constrained domains.

However, they also exposed limitations:

- Knowledge acquisition was expensive.
- Systems were often brittle.
- Maintaining rule bases became difficult.
- Generalization to unfamiliar situations was limited.

This contributed to the eventual expansion of statistical and learning-based approaches.

### **11.3. The AI winters**

AI did not develop through uninterrupted progress.

There were periods when expectations exceeded what contemporary computers and algorithms could deliver.

These periods became known as AI winters.

Two particularly important downturns occurred:

- The first major period of disillusionment emerged during the 1970s.
- Another major downturn followed the collapse of substantial commercial interest in expert systems during the late 1980s and early 1990s.

The reasons included:

- Computational limitations.
- Insufficient training data.
- Poor generalization.
- Excessively ambitious predictions.
- Difficulty translating laboratory demonstrations into reliable products.

The history is important because it demonstrates that theoretical possibility, experimental demonstrations, and economically viable technology are three different things.

## **12. 1980–2010: The transition toward statistical machine learning**

The next major transformation was a gradual shift away from manually specifying most of a system's knowledge.

Researchers increasingly focused on systems that could infer patterns from data.

This did not eliminate symbolic AI. Both traditions continued to develop.

### **12.1. Backpropagation and the revival of neural networks**

One of the most consequential developments was the popularization of backpropagation for training multilayer neural networks.

In 1986, David Rumelhart, Geoffrey Hinton, and Ronald Williams published:

*Learning representations by back-propagating errors.*

The work demonstrated how errors could be propagated backward through a multilayer network to adjust its weights.

The basic process is:

1. Supply training input.
2. Calculate the network's prediction.
3. Compare the prediction with the desired output.
4. Calculate the error.
5. Propagate gradients backward.
6. Adjust the network parameters.
7. Repeat.

Mathematically, gradient-based optimization adjusts parameters approximately according to:

\\[ \theta\_{t+1}=\theta_t-\eta\nabla\_\theta L(\theta_t) \\]

Where:

- \\(\theta\\) represents model parameters.
- \\(L\\) represents the loss function.
- \\(\eta\\) represents the learning rate.

The underlying mathematical technique was not invented in 1986; related forms of gradient computation and backpropagation had earlier antecedents.

However, the 1986 publication was a major milestone in demonstrating its practical significance for learning internal representations in multilayer networks.

### **12.2. Statistical machine learning**

During the 1990s and 2000s, statistical approaches became increasingly important.

Some particularly influential developments included:

- Bayesian networks.
- Hidden Markov models.
- Support vector machines.
- Decision trees.
- Random forests.
- Ensemble learning.
- Statistical natural language processing.
- Reinforcement learning.

The central shift was from attempting to encode all relevant knowledge explicitly toward learning useful representations and decision functions from data.

For example, consider spam detection.

A traditional rule-based system might use:

```
IF email contains suspicious phrase
AND sender is unknown
THEN classify as spam
```

A statistical learning system instead estimates relationships between observed features and their associated classes from examples.

It can learn patterns that were never explicitly specified by its programmer.

This is an important step toward the machine-learning paradigm that dominates much of contemporary AI.

## **13. 2010–2020: Deep learning changes the technological landscape**

The modern neural-network revolution

[2012: AlexNet Wins the ImageNet Challenge – AskPromotheus.ai](https://images.openai.com/static-rsc-4/fy-Boe-OZpssQxvFZWyVrGr8X1XKnogB3ZQK8LuyRa9PhQb8nJeQs9CQ0N64EjUj3pEG-aXlJfveg6qWvKKiT10fFT5JUICvtrUixn0VvlAxIojxAFAkk_lFwwMhRGdCplt2KVtfe1ZtG0pl3L-56s_gg6zgHLAUgq5n5rZDWxc?purpose=inline)

[Visual Perception with Deep Learning | by Samruddhi Pate | Medium](https://images.openai.com/static-rsc-4/qzFI_Zj67MOjdmqxVIBUW8lUef3cSna00U8s_oxOMVtxYFksccHMfLDHZPae0TMd8DT2b128v5xc3iQ6Rc6br5M4J8WdWx4q1aIJQ-uwkM6buwayszYdS-Dfqi8L5iyoMgN-3Wie26uJsAsjZ0YryObCpXQs4Jj3MXPix8_RkrI?purpose=inline)

[Benchmarking data: Parallel Distributed Training of Deep Learning Models | by Roshan Ramkeesoon | Analytics Vidhya | Medium](https://images.openai.com/static-rsc-4/0b-dMtdmBY_HxZv_ze_qE0UxKwS_UoQDv1Jh-xkt_LUuc5tpGRQ1sjINRzr7OI-JxnxDPZ4ScPimjhopO6A21zpWPirErZvWZQ467uYGRIrYYhBdm9c1CzdRGpJ07WMaYryYZEPP-2ilj0aHB_mlWq1lwq2q_0nL1hpPebPxVwY?purpose=inline)

5

Several developments converged:

1. More powerful GPUs.
2. Larger datasets.
3. Improved optimization algorithms.
4. Better neural network architectures.
5. Increased availability of distributed computing.

### **13.1. AlexNet and the 2012 breakthrough**

In 2012, Alex Krizhevsky, Ilya Sutskever, and Geoffrey Hinton introduced AlexNet.

It achieved a major breakthrough in the ImageNet Large Scale Visual Recognition Challenge.

Its significance was not that neural networks had suddenly been invented.

Neural networks had existed for decades.

Rather, AlexNet demonstrated the effectiveness of training a relatively deep convolutional neural network on a large image dataset using GPU acceleration.

The consequences were substantial.

Deep learning rapidly became influential in:

- Computer vision.
- Speech recognition.
- Natural language processing.
- Image classification.
- Object detection.
- Autonomous systems.

The research also helped change how the industry approached machine learning.

Instead of manually designing extensive feature-extraction pipelines, researchers increasingly trained neural networks to learn useful representations directly from data.

### **13.2. Word embeddings and representation learning**

Another major development involved representing words as numerical vectors.

Traditional symbolic language-processing systems frequently relied on manually specified rules and discrete representations.

Neural approaches increasingly represented linguistic elements through continuous numerical embeddings.

A word could be represented as:

\\[ w \in \mathbb{R}^{d} \\]

Where \\(d\\) is the embedding dimension.

The important idea was that semantic and syntactic relationships could be reflected in the geometric relationships between vectors.

This became particularly influential in neural language processing.

### **13.3. The Transformer (2017)**

[\[NeurIPS 2017\] Attention Is All You Need](https://images.openai.com/static-rsc-4/1P47UYK16Bx4qoRIdwWb3JORVhEHJUYa9oFnUWI7CPyzUi610YVZw06gUMTZf3Ke9cnyoob1aPDnTJHGX_c1JjEp43121jsCQ5mNunHRoRSt8CP16MqNRlNkMfTBx3Wh6IHoy7x-7gkZh2bvcBNhbIugIL2ZvTihxiBGKFtb0r8?purpose=inline)

[until.blog](https://until.blog/%40lsjdg/attention-is-all-you-need?utm_source=chatgpt.com)

In June 2017, researchers at Google published one of the most consequential AI papers of the modern era:

*Attention Is All You Need.*

The authors introduced the Transformer architecture.

The original research team included:

- Ashish Vaswani.
- Noam Shazeer.
- Niki Parmar.
- Jakob Uszkoreit.
- Llion Jones.
- Aidan N. Gomez.
- Łukasz Kaiser.
- Illia Polosukhin.

The paper proposed an architecture based entirely on attention mechanisms, dispensing with recurrent and convolutional components in its principal sequence-transduction architecture.

The most important innovation was the attention mechanism.

Rather than processing language strictly one token after another, self-attention enables the model to evaluate relationships between different positions in a sequence.

A simplified scaled dot-product attention expression is:

\\[ Attention(Q,K,V)= softmax\left(\frac{QK^T}{\sqrt{d_k}}\right)V \\]

Where:

- \\(Q\\): queries.
- \\(K\\): keys.
- \\(V\\): values.
- \\(d_k\\): dimensionality of the keys.

The mechanism allows each token to incorporate information from other relevant tokens.

For example, in:

"The programmer deployed the application because it was ready."

A language model needs to understand relationships between words across the sentence, including what "it" refers to.

Attention provides a powerful computational mechanism for representing such relationships.

The Transformer became the architectural foundation of many subsequent large language models.

Original paper:

[Attention Is All You Need — original 2017 research paper](https://arxiv.org/abs/1706.03762?utm_source=chatgpt.com).

### **13.4. The emergence of large language models**

The Transformer architecture made it increasingly practical to train models on enormous collections of text.

The development of large language models involved several stages:

**Pretraining**

A model learns statistical structure from large amounts of text, often by predicting missing or subsequent tokens.

**Fine-tuning**

A pretrained model is adapted to particular tasks or behavioral requirements.

**Instruction tuning**

The model is trained on examples of instructions and appropriate responses.

**Preference optimization**

The model is further optimized using human preferences or other feedback signals.

These developments contributed to the emergence of conversational AI systems.

A critical distinction:

A large language model does not simply contain a database of answers. It learns parameters that encode statistical relationships and patterns from training data.

At inference time, it uses those learned parameters to calculate distributions over possible next tokens and generate sequences.

This is one reason modern generative AI differs substantially from the rule-based expert systems of the 1970s and 1980s.

## **14. 2020–2026: Generative AI and the convergence of earlier traditions**

[생성형 AI 만난 ‘시리’는 어떻게 똑똑해질 수 있을까? | 요즘IT](https://images.openai.com/static-rsc-4/v9VOmRYal_84n5ZRo1CSIfY-t3Yid8m1AxL1kERurr5gHnAFZDR3xyOaT_IF_O5388UeqFEefAIDMMkGwY_kbWq4oMjr1-IsFgdXqgy2fpfhl9CPDN0ZSDVBJK9gxDz9VCQVtzl45OAz0fIuCu8sO4dTHyPuNQ08sGvGKPo5nMs?purpose=inline)

[How Multimodal LLMs Actually Work: Part 1 — Foundations and Vision Processing | by Sweety Tripathi | Coinmonks | Medium](https://images.openai.com/static-rsc-4/EubOZQTTxEDDJiLTaYbHc6FpiOzPA4UCXTiPN34Y34__WY_Ayo5MH_Q3ZgvZumWdd-PB1wDTfj5a3uknyTURTMp7ptUqUGn9FrENxYERUG4DOZl34ioAp_2X8YklsdotMxcEw3XpR2Cl8WawgXQts6PF012Jlpp_OLR8r9dQT_g?purpose=inline)

[First in-depth look at Elon Musk's 100,000 GPU AI cluster — xAI Colossus reveals its secrets | Tom's Hardware](https://images.openai.com/static-rsc-4/vn1h1_QfkDVRS9SixeszHTFgRpoVTSb_gmH445-_KsUKlEAsyV948QmG25s29cPoGKMuEGxO0qTVq0ovnbYJfaWjYC8O9QqzxD_wEbY17RtTdN7bD4jkG2mfpnXlfQ5WOiER8JMXR0upkVAmU2X7cltfIu4xR5dbxdwcRP-C-lM?purpose=inline)

5

Contemporary AI is not the product of a single algorithm.

It is the convergence of decades of research in:

- Deep learning.
- Statistical inference.
- Information theory.
- Natural language processing.
- Reinforcement learning.
- Computer vision.
- Distributed computing.
- Optimization.
- Human-computer interaction.

The development of large language models, multimodal models, image generators, speech systems, and AI agents represents the combination of these traditions.

### **14.1. The generative paradigm**

Earlier AI systems were frequently designed to classify, predict, search, or make decisions.

Generative AI introduced a much more expansive set of capabilities.

Models can now generate:

- Natural language.
- Computer programs.
- Images.
- Audio.
- Video.
- Structured data.
- Mathematical solutions.
- Multimodal outputs.

The underlying principle varies by architecture, but generative models learn statistical structures that allow them to produce new samples consistent with patterns in their training distributions.

### **14.2. Why modern AI is historically significant**

Consider the distance between Leibniz's seventeenth-century ambition and contemporary language models.

Leibniz imagined formalizing knowledge and reasoning so that intellectual operations could be performed through symbolic calculation.

Modern neural language models do not implement Leibniz's proposed universal formal language. They use a fundamentally different mathematical approach.

Nevertheless, both belong to the broader historical project of representing aspects of human intellectual activity in a form that machines can manipulate.

The historical continuity is conceptual rather than a direct implementation lineage.

Similarly:

- McCulloch and Pitts anticipated computational models of neural activity.
- Rosenblatt developed a learning machine based on artificial neurons.
- Backpropagation enabled more effective training of multilayer networks.
- Deep learning made large-scale representation learning practical.
- Transformers enabled highly effective sequence modeling.
- Large language models brought these developments into broadly accessible interactive systems.

The important point is that contemporary AI is not a sudden invention. It is the accumulated result of several centuries of mathematical, philosophical, scientific, and engineering developments.

# **15. The deeper historical analysis: Where did AI actually originate?**

We have now examined the chronology. But chronology alone does not explain the intellectual origins of AI.

The more interesting question is: **What fundamental ideas had to exist before artificial intelligence became possible?**

I would distinguish five major intellectual lineages.

## **The five foundations of AI**

Foundation 1

**Formal logic and symbolic reasoning**

Aristotle → Leibniz → Boole → Frege → Russell and Whitehead → Symbolic AI.

The idea: Reasoning can be represented through formal rules and symbols.

Foundation 2

**Mechanization and general computation**

Pascal → Leibniz → Babbage → Lovelace → Turing → Digital computers.

The idea: Intellectual operations can be transferred to programmable machines.

Foundation 3

**Neuroscience and connectionism**

Biological neuron research → McCulloch and Pitts → Rosenblatt → Backpropagation → Deep learning.

The idea: Complex computational behavior can emerge from networks of simple interconnected units.

Foundation 4

**Information, probability and learning**

Probability theory → Shannon → Statistical learning → Bayesian methods → Modern machine learning.

The idea: Uncertainty and patterns in observations can be represented and computationally exploited.

Foundation 5

**Control, feedback and autonomous behavior**

Mechanical engineering → Cybernetics → Robotics → Reinforcement learning → Autonomous agents.

The idea: Systems can perceive their environment, act, evaluate feedback, and adjust their behavior.

These traditions did not develop in isolation forever. Their convergence produced modern AI.

## **16. A historical timeline: The essential milestones**

The following timeline distinguishes early intellectual antecedents from actual computational and scientific developments.

| Date                    | Person / development           | Historical significance                              |
| ----------------------- | ------------------------------ | ---------------------------------------------------- |
| Ancient Greece          | Aristotle                      | Systematic formal logic                              |
| Ancient Greek mythology | Hephaestus and Talos           | Early imagination of artificial beings               |
| 1206                    | Al-Jazari                      | Sophisticated mechanical automata                    |
| 1642                    | Pascal                         | Mechanical arithmetic                                |
| 1651                    | Hobbes                         | Computational interpretation of reasoning            |
| 1660s onward            | Leibniz                        | Universal symbolic language and mechanized reasoning |
| 1847–1854               | George Boole                   | Algebraic logic                                      |
| 1830s                   | Babbage                        | Analytical Engine                                    |
| 1843                    | Ada Lovelace                   | Early published algorithm for a programmable machine |
| 1879                    | Frege                          | Modern formal logic                                  |
| 1936                    | Turing                         | Universal computation                                |
| 1943                    | McCulloch and Pitts            | Mathematical neural networks                         |
| 1948                    | Wiener                         | Cybernetics                                          |
| 1948                    | Shannon                        | Information theory                                   |
| 1950                    | Turing                         | Machine intelligence and imitation game              |
| 1955                    | Dartmouth proposal             | Formal naming and research agenda                    |
| 1956                    | Dartmouth project              | AI recognized as a scientific discipline             |
| 1958                    | Rosenblatt                     | Perceptron                                           |
| 1959                    | Arthur Samuel                  | Practical machine learning                           |
| 1960s–1970s             | Expert systems and symbolic AI | Knowledge-based reasoning                            |
| 1986                    | Backpropagation research       | Effective multilayer neural network training         |
| 1990s–2000s             | Statistical machine learning   | Data-driven predictive models                        |
| 2012                    | AlexNet                        | Modern deep learning breakthrough                    |
| 2017                    | Transformer                    | Attention-based sequence modeling                    |
| 2020s                   | Large language models          | Large-scale generative and conversational AI         |

## **17. A particularly important distinction: Who actually invented AI?**

There is no historically defensible single inventor of Artificial Intelligence.

However, different people deserve recognition for different foundational contributions.

| Question                                                                   | Historically important figure           |
| -------------------------------------------------------------------------- | --------------------------------------- |
| Who formalized classical deductive logic?                                  | Aristotle                               |
| Who envisioned mechanized symbolic reasoning?                              | Leibniz                                 |
| Who designed an early general-purpose programmable computer?               | Babbage                                 |
| Who developed an early published algorithm for a programmable computer?    | Ada Lovelace                            |
| Who established the mathematical theory of universal computation?          | Turing                                  |
| Who established an early mathematical model of artificial neural networks? | McCulloch and Pitts                     |
| Who established the cybernetics research tradition?                        | Norbert Wiener                          |
| Who founded information theory?                                            | Claude Shannon                          |
| Who developed the name Artificial Intelligence?                            | John McCarthy                           |
| Who organized the foundational AI research proposal?                       | McCarthy, Minsky, Rochester and Shannon |
| Who developed an early influential machine-learning program?               | Arthur Samuel                           |
| Who pioneered the perceptron?                                              | Frank Rosenblatt                        |

There are other important contributors, particularly Alonzo Church, Emil Post, Bertrand Russell, Alfred North Whitehead, Donald Hebb, and many researchers who helped establish statistical learning and neural computation.

The distinction between a field's intellectual ancestors and its formal founders is important.

For example, Aristotle did not invent AI. But without the intellectual development of formal logic, much of the subsequent history of symbolic AI would be difficult to understand.

Likewise, Turing did not invent AI in 1936. He established a computational framework that made the question of machine intelligence mathematically meaningful.

And McCarthy did not invent machine intelligence in 1956. He gave the emerging research discipline its enduring name.

# **18. My interpretation: What is the real origin of AI?**

There is a deeper philosophical connection that I think is particularly important.

For thousands of years, humans have attempted to understand three things:

**First: What is intelligence?**

Is it reasoning? Memory? Learning? Understanding? Recognition? Planning? The ability to solve unfamiliar problems?

Aristotle and later philosophers examined the nature of reasoning and knowledge.

**Second: Can intelligence be represented?**

Can knowledge, concepts, relationships, and logical operations be expressed in a formal language?

This is where Leibniz, Boole, Frege, and the mathematical logicians become important.

**Third: Can representations be manipulated by machines?**

Can a physical or computational system execute procedures over representations, learn from experience, and produce behavior that we recognize as intelligent?

This is where Babbage, Lovelace, Turing, McCulloch, Pitts, Rosenblatt, and subsequent computer scientists enter the picture.

These questions progressively converged.

I would express the historical development as follows:

## **The intellectual evolution of AI**

**Human philosophical inquiry**

What is thought and intelligence?

**Formal mathematics and logic**

Can reasoning be represented mathematically?

**Computational theory**

Can machines execute general procedures?

**Symbolic reasoning**

Rules, logic, knowledge

**Neural learning**

Networks, patterns, adaptation

**Modern Artificial Intelligence**

Learning, reasoning, perception, generation and autonomous action

There is also an important distinction between the historical origins of AI and the origins of the human ambition to create artificial intelligence.

The latter is much older.

The former requires mathematical formalization, theories of computation, programmable machinery, and experimental research.

Consequently, if someone asks me when AI began, I would give three dates depending on what they mean:

- **Ancient intellectual origins:** At least the classical Greek period, with important earlier and parallel traditions in other civilizations.
- **Scientific and computational foundations:** Particularly the seventeenth through twentieth centuries, culminating in the work of Turing and early neural computation.
- **AI as a formally named research discipline:** 1956, Dartmouth.

That is a more historically accurate answer than attributing the entire invention of AI to one individual.

# **19. Original historical sources: A reading list**

Since you explicitly requested original, verifiable sources, I would prioritize primary publications over modern articles summarizing the history.

The following are particularly valuable.

## **Primary sources and original research**

Organized approximately chronologically

**1. Aristotle — Prior Analytics**

Classical period · Formal deductive logic

[Read the original philosophical work in translation](https://classics.mit.edu/Aristotle/prior.html?utm_source=chatgpt.com).

**2. Gottfried Leibniz — Dissertations and writings on the Characteristica Universalis**

Seventeenth century · Universal symbolic language and mechanized reasoning

[Leibniz — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/leibniz/?utm_source=chatgpt.com).

**3. George Boole — The Mathematical Analysis of Logic (1847)**

Mathematical foundations of formal logic

[Find digitized original editions](https://archive.org/search?query=title:%22The+Mathematical+Analysis+of+Logic%22+AND+creator:Boole\&utm_source=chatgpt.com).

**4. Ada Lovelace — Notes on the Analytical Engine (1843)**

Early programmable computation

[Read Lovelace's notes](https://www.fourmilab.ch/babbage/sketch.html?utm_source=chatgpt.com).

**5. Alan Turing — On Computable Numbers (1936)**

Theoretical foundations of universal computation

[Original paper (PDF)](https://cs.stanford.edu/people/trevisan/cs172-07/turing36.pdf?utm_source=chatgpt.com#page=1).

**6. McCulloch and Pitts — A Logical Calculus of the Ideas Immanent in Nervous Activity (1943)**

Mathematical neural computation

[Original paper (PDF)](https://www.cs.cmu.edu/~cdm/resources/McCullochPitts1943.pdf?utm_source=chatgpt.com#page=4).

**7. Norbert Wiener — Cybernetics (1948)**

Control, feedback and communication

[Find original editions](https://archive.org/search?query=title:Cybernetics+AND+creator:Norbert+Wiener\&utm_source=chatgpt.com).

**8. Alan Turing — Computing Machinery and Intelligence (1950)**

Direct examination of machine intelligence

[Original journal publication](https://academic.oup.com/mind/article/LIX/236/433/986238?utm_source=chatgpt.com).

**9. Dartmouth proposal (1955)**

Original document establishing the AI research agenda

[Original proposal (PDF)](https://www-formal.stanford.edu/jmc/history/dartmouth.pdf?utm_source=chatgpt.com#page=1).

**10. Frank Rosenblatt — The Perceptron (1958)**

Early artificial neural networks and learning

[Original paper (PDF)](https://web.stanford.edu/class/psych209a/ReadingsByDate/01_30/Rosenblatt58Perceptron.pdf?utm_source=chatgpt.com#page=1).

**11. Arthur Samuel — Some Studies in Machine Learning Using the Game of Checkers (1959)**

Practical machine learning

[Original paper (PDF)](https://www.cs.virginia.edu/~evans/greatworks/samuel1959.pdf?utm_source=chatgpt.com#page=1).

**12. Rumelhart, Hinton and Williams — Learning Representations by Back-propagating Errors (1986)**

Multilayer neural network learning

[Original Nature publication](https://www.nature.com/articles/323533a0?utm_source=chatgpt.com).

**13. Krizhevsky, Sutskever and Hinton — ImageNet Classification with Deep Convolutional Neural Networks (2012)**

Deep learning breakthrough

[Original NeurIPS paper (PDF)](https://proceedings.neurips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf?utm_source=chatgpt.com#page=1).

**14. Vaswani et al. — Attention Is All You Need (2017)**

The Transformer architecture

[Original NeurIPS paper (PDF)](https://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf?utm_source=chatgpt.com#page=1).

**Additional scholarly historical reference:** The Stanford Encyclopedia of Philosophy has a particularly useful entry that examines the philosophical and scientific history of AI rather than just its technological milestones.

[Artificial Intelligence — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/artificial-intelligence/?utm_source=chatgpt.com).

## **Final conclusion**

The most important insight I would take away from this history is that AI was not originally a computer science problem.

It was a philosophical problem, subsequently transformed into a mathematical problem, then a computational problem, and finally an engineering discipline.

The progression can be summarized:

- Aristotle asked how valid reasoning works.
- Leibniz imagined reasoning as a formal calculus.
- Babbage designed machinery capable of executing general computational procedures.
- Lovelace recognized the potential of programmable symbolic manipulation.
- Boole and Frege formalized the mathematical language of logic.
- Turing established the theoretical framework of general computation and directly investigated machine intelligence.
- McCulloch and Pitts connected neural activity with mathematical computation.
- Shannon and Wiener developed foundations for information processing and feedback.
- McCarthy and his colleagues established Artificial Intelligence as a named scientific discipline.
- Rosenblatt, Hinton, and many subsequent researchers developed learning-based computational systems.
- The Transformer and large-scale neural networks brought these traditions into the generative AI era.

**AI is ultimately the result of humanity's centuries-long attempt to understand, formalize, reproduce, and extend its own intellectual capabilities through artificial systems.**

That is its real historical origin.