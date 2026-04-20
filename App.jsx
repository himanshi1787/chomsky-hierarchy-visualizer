import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=JetBrains+Mono:wght@400;600&family=Inter:wght@300;400;500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    background: #050d1a;
    color: #e2e8f0;
    font-family: 'Inter', sans-serif;
    min-height: 100vh;
  }

  .app {
    min-height: 100vh;
    background: #050d1a;
    background-image:
      linear-gradient(rgba(0,180,216,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,180,216,0.03) 1px, transparent 1px);
    background-size: 40px 40px;
  }

  .header {
    text-align: center;
    padding: 48px 20px 32px;
    border-bottom: 1px solid rgba(0,180,216,0.15);
  }

  .header-badge {
    display: inline-block;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: #00b4d8;
    border: 1px solid rgba(0,180,216,0.4);
    padding: 4px 14px;
    border-radius: 20px;
    margin-bottom: 16px;
    letter-spacing: 2px;
    text-transform: uppercase;
  }

  .header h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(28px, 5vw, 52px);
    font-weight: 900;
    background: linear-gradient(135deg, #00b4d8, #90e0ef, #caf0f8);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    line-height: 1.1;
    margin-bottom: 12px;
  }

  .header p {
    color: #94a3b8;
    font-size: 15px;
    max-width: 500px;
    margin: 0 auto;
    font-weight: 300;
  }

  .tabs {
    display: flex;
    justify-content: center;
    gap: 4px;
    padding: 24px 20px 0;
    flex-wrap: wrap;
  }

  .tab-btn {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    padding: 10px 22px;
    border-radius: 8px;
    border: 1px solid rgba(255,255,255,0.1);
    background: rgba(255,255,255,0.03);
    color: #64748b;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 0.5px;
  }

  .tab-btn:hover { color: #94a3b8; border-color: rgba(255,255,255,0.2); }

  .tab-btn.active {
    background: rgba(0,180,216,0.15);
    border-color: #00b4d8;
    color: #00b4d8;
  }

  .content { padding: 32px 20px 60px; max-width: 1100px; margin: 0 auto; }

  /* ── HIERARCHY TAB ── */
  .hierarchy-wrap { display: flex; flex-direction: column; align-items: center; gap: 40px; }

  .rings-container {
    position: relative;
    width: 380px;
    height: 380px;
    flex-shrink: 0;
  }

  .ring {
    position: absolute;
    border-radius: 50%;
    border: 2px solid;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
  }

  .ring:hover { filter: brightness(1.3); transform: translate(-50%, -50%) scale(1.03); }
  .ring.selected { filter: brightness(1.4); }

  .ring-0 { width: 380px; height: 380px; border-color: rgba(239,68,68,0.6); background: rgba(239,68,68,0.06); }
  .ring-1 { width: 290px; height: 290px; border-color: rgba(245,158,11,0.6); background: rgba(245,158,11,0.06); }
  .ring-2 { width: 210px; height: 210px; border-color: rgba(34,197,94,0.6); background: rgba(34,197,94,0.06); }
  .ring-3 { width: 130px; height: 130px; border-color: rgba(0,180,216,0.8); background: rgba(0,180,216,0.12); }

  .ring-label {
    position: absolute;
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    pointer-events: none;
  }

  .ring-0 .ring-label { top: 12px; color: #ef4444; }
  .ring-1 .ring-label { top: 12px; color: #f59e0b; }
  .ring-2 .ring-label { top: 12px; color: #22c55e; }
  .ring-3 .ring-label { color: #00b4d8; text-align: center; }

  .detail-panel {
    width: 100%;
    max-width: 600px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 16px;
    padding: 28px;
  }

  .detail-panel h2 {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    margin-bottom: 6px;
  }

  .detail-panel .type-badge {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    padding: 3px 10px;
    border-radius: 20px;
    display: inline-block;
    margin-bottom: 16px;
  }

  .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 16px; }

  .detail-card {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 10px;
    padding: 14px;
  }

  .detail-card .label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #64748b;
    margin-bottom: 6px;
    font-family: 'JetBrains Mono', monospace;
  }

  .detail-card .value {
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    color: #e2e8f0;
  }

  .examples-list { display: flex; flex-wrap: wrap; gap: 8px; }

  .example-tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    padding: 4px 10px;
    border-radius: 6px;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    color: #94a3b8;
  }

  .hint-text {
    text-align: center;
    color: #475569;
    font-size: 13px;
    font-style: italic;
    margin-top: 16px;
  }

  /* ── COMPARE TAB ── */
  .compare-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }

  .compare-card {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 14px;
    padding: 22px;
    border-top-width: 3px;
    transition: transform 0.2s;
  }

  .compare-card:hover { transform: translateY(-4px); }

  .compare-card h3 {
    font-family: 'Playfair Display', serif;
    font-size: 17px;
    margin-bottom: 4px;
  }

  .compare-card .type-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    color: #64748b;
    margin-bottom: 16px;
    display: block;
  }

  .compare-row { margin-bottom: 12px; }

  .compare-row .key {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #475569;
    font-family: 'JetBrains Mono', monospace;
    margin-bottom: 3px;
  }

  .compare-row .val {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    color: #cbd5e1;
  }

  /* ── GRAMMAR EXPLORER ── */
  .explorer-tabs { display: flex; gap: 8px; margin-bottom: 24px; flex-wrap: wrap; }

  .exp-tab {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    padding: 8px 18px;
    border-radius: 8px;
    border: 1px solid rgba(255,255,255,0.08);
    background: transparent;
    color: #64748b;
    cursor: pointer;
    transition: all 0.2s;
  }

  .exp-tab.active { background: rgba(255,255,255,0.06); color: #e2e8f0; border-color: rgba(255,255,255,0.2); }

  .explorer-content {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 14px;
    padding: 28px;
  }

  .explorer-content h2 {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    margin-bottom: 6px;
  }

  .explorer-content .desc {
    color: #94a3b8;
    font-size: 14px;
    margin-bottom: 22px;
    line-height: 1.6;
  }

  .production-box {
    background: rgba(0,0,0,0.3);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 10px;
    padding: 18px;
    margin-bottom: 16px;
  }

  .production-box .prod-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #64748b;
    font-family: 'JetBrains Mono', monospace;
    margin-bottom: 10px;
  }

  .production-box .prod-rule {
    font-family: 'JetBrains Mono', monospace;
    font-size: 14px;
    color: #e2e8f0;
    margin-bottom: 6px;
  }

  .production-box .prod-rule span { color: #00b4d8; }

  .example-block {
    background: rgba(0,180,216,0.05);
    border: 1px solid rgba(0,180,216,0.15);
    border-radius: 10px;
    padding: 16px;
    margin-bottom: 12px;
  }

  .example-block .ex-title {
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 6px;
  }

  .example-block .ex-desc { font-size: 13px; color: #94a3b8; line-height: 1.5; }

  .notation-legend {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 10px;
    margin-top: 20px;
  }

  .legend-item {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 8px;
    padding: 12px;
  }

  .legend-item .sym {
    font-family: 'JetBrains Mono', monospace;
    font-size: 16px;
    font-weight: 600;
    color: #00b4d8;
    margin-bottom: 4px;
  }

  .legend-item .sym-desc { font-size: 12px; color: #64748b; }

  /* ── QUIZ TAB ── */
  .quiz-wrap { max-width: 680px; margin: 0 auto; }

  .quiz-progress {
    display: flex;
    gap: 6px;
    margin-bottom: 28px;
  }

  .progress-dot {
    height: 4px;
    flex: 1;
    border-radius: 2px;
    background: rgba(255,255,255,0.1);
    transition: background 0.3s;
  }

  .progress-dot.done { background: #00b4d8; }
  .progress-dot.current { background: rgba(0,180,216,0.5); }

  .quiz-card {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 16px;
    padding: 32px;
  }

  .quiz-num {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: #475569;
    margin-bottom: 12px;
    letter-spacing: 1px;
  }

  .quiz-q {
    font-family: 'Playfair Display', serif;
    font-size: 20px;
    margin-bottom: 24px;
    line-height: 1.4;
    color: #e2e8f0;
  }

  .quiz-options { display: flex; flex-direction: column; gap: 10px; }

  .quiz-option {
    padding: 14px 18px;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.08);
    background: rgba(255,255,255,0.03);
    color: #94a3b8;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
    text-align: left;
    font-family: 'Inter', sans-serif;
  }

  .quiz-option:hover:not(:disabled) {
    border-color: rgba(0,180,216,0.4);
    color: #e2e8f0;
    background: rgba(0,180,216,0.06);
  }

  .quiz-option.correct { border-color: #22c55e; background: rgba(34,197,94,0.1); color: #22c55e; }
  .quiz-option.wrong { border-color: #ef4444; background: rgba(239,68,68,0.1); color: #ef4444; }

  .quiz-explanation {
    margin-top: 16px;
    padding: 14px;
    background: rgba(0,180,216,0.06);
    border: 1px solid rgba(0,180,216,0.15);
    border-radius: 10px;
    font-size: 13px;
    color: #94a3b8;
    line-height: 1.6;
  }

  .quiz-next {
    margin-top: 20px;
    width: 100%;
    padding: 13px;
    border-radius: 10px;
    border: 1px solid #00b4d8;
    background: rgba(0,180,216,0.1);
    color: #00b4d8;
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .quiz-next:hover { background: rgba(0,180,216,0.2); }

  .score-screen { text-align: center; padding: 40px 20px; }

  .score-screen .score-num {
    font-family: 'Playfair Display', serif;
    font-size: 80px;
    font-weight: 900;
    background: linear-gradient(135deg, #00b4d8, #90e0ef);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    line-height: 1;
    margin-bottom: 8px;
  }

  .score-screen .score-label { color: #64748b; font-size: 14px; margin-bottom: 24px; }

  .score-screen .score-msg {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    color: #e2e8f0;
    margin-bottom: 28px;
  }

  .restart-btn {
    padding: 13px 32px;
    border-radius: 10px;
    border: 1px solid #00b4d8;
    background: rgba(0,180,216,0.1);
    color: #00b4d8;
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .restart-btn:hover { background: rgba(0,180,216,0.2); }

  @media (max-width: 600px) {
    .rings-container { width: 300px; height: 300px; }
    .ring-0 { width: 300px; height: 300px; }
    .ring-1 { width: 228px; height: 228px; }
    .ring-2 { width: 164px; height: 164px; }
    .ring-3 { width: 100px; height: 100px; }
    .detail-grid { grid-template-columns: 1fr; }
  }
`;

const TYPES = [
  {
    id: 0,
    name: "Recursively Enumerable",
    short: "Type-0",
    color: "#ef4444",
    colorLight: "rgba(239,68,68,0.15)",
    automaton: "Turing Machine",
    production: "α → β  (α contains at least one variable)",
    closure: "Union, Concatenation, Kleene Star",
    examples: ["Halting Problem", "Post Correspondence", "aⁿbⁿcⁿ (TM)", "All CFL"],
    desc: "The most powerful class. Generated by unrestricted grammars. Recognized by Turing Machines. Includes all languages that are at least semi-decidable.",
    rules: [
      { rule: "α → β", note: "where α ∈ (V∪T)* V (V∪T)*, β ∈ (V∪T)*" },
      { rule: "No restriction on production length", note: "β can be shorter, equal, or longer than α" },
    ],
    exampleDetails: [
      { title: "L = {aⁿbⁿcⁿ | n ≥ 1}", desc: "Requires counting three symbols simultaneously — only a Turing Machine can track this." },
      { title: "Halting Problem", desc: "Whether a TM halts on input — undecidable but recursively enumerable." },
    ],
  },
  {
    id: 1,
    name: "Context-Sensitive",
    short: "Type-1",
    color: "#f59e0b",
    colorLight: "rgba(245,158,11,0.15)",
    automaton: "Linear Bounded Automaton",
    production: "αAβ → αγβ  (|γ| ≥ 1)",
    closure: "Union, Concatenation, Kleene Star, Intersection, Complement",
    examples: ["aⁿbⁿcⁿ", "aⁿbⁿcⁿdⁿ", "ww (copy language)", "Syntax of some programming languages"],
    desc: "Generated by context-sensitive grammars where productions cannot shrink the string. Recognized by Linear Bounded Automata (LBA).",
    rules: [
      { rule: "αAβ → αγβ", note: "A ∈ V, α,β ∈ (V∪T)*, γ ∈ (V∪T)⁺" },
      { rule: "|left-hand side| ≤ |right-hand side|", note: "Productions are non-contracting" },
    ],
    exampleDetails: [
      { title: "L = {aⁿbⁿcⁿ | n ≥ 1}", desc: "Context-sensitive — the context (surrounding symbols) determines valid substitutions." },
      { title: "L = {ww | w ∈ {a,b}*}", desc: "Copy language — requires matching the first half exactly with the second half." },
    ],
  },
  {
    id: 2,
    name: "Context-Free",
    short: "Type-2",
    color: "#22c55e",
    colorLight: "rgba(34,197,94,0.15)",
    automaton: "Pushdown Automaton",
    production: "A → γ  (A is a single variable)",
    closure: "Union, Concatenation, Kleene Star (NOT intersection/complement)",
    examples: ["aⁿbⁿ", "Palindromes", "Arithmetic expressions", "Most programming language syntax"],
    desc: "Generated by context-free grammars. A single variable is replaced regardless of surrounding context. Recognized by Pushdown Automata (PDA with a stack).",
    rules: [
      { rule: "A → γ", note: "A ∈ V (single variable), γ ∈ (V∪T)*" },
      { rule: "Left side is always a single variable", note: "No context required for substitution" },
    ],
    exampleDetails: [
      { title: "L = {aⁿbⁿ | n ≥ 0}", desc: "S → aSb | ε generates equal a's and b's. A PDA pushes a's and pops for each b." },
      { title: "Palindromes over {a,b}", desc: "S → aSa | bSb | a | b | ε — the stack stores the first half for matching." },
    ],
  },
  {
    id: 3,
    name: "Regular",
    short: "Type-3",
    color: "#00b4d8",
    colorLight: "rgba(0,180,216,0.15)",
    automaton: "Finite Automaton (DFA/NFA)",
    production: "A → aB  or  A → a  (right-linear)",
    closure: "Union, Intersection, Complement, Concatenation, Kleene Star, Reversal",
    examples: ["(ab)*", "Strings ending in 0", "Email format patterns", "Identifiers in code"],
    desc: "The simplest class. Generated by regular grammars (right-linear or left-linear). Recognized by Finite Automata. Expressible as Regular Expressions.",
    rules: [
      { rule: "A → aB  (right-linear)", note: "A,B ∈ V, a ∈ T" },
      { rule: "A → a   (terminal)", note: "A ∈ V, a ∈ T" },
      { rule: "A → ε   (epsilon)", note: "allowed" },
    ],
    exampleDetails: [
      { title: "L = (ab)*", desc: "Regex: (ab)* — DFA alternates between two states reading 'a' then 'b' in cycle." },
      { title: "L = {w | w ends in '00'}", desc: "Only needs to remember last 2 characters — a 3-state DFA suffices." },
    ],
  },
];

const QUIZ_QUESTIONS = [
  {
    q: "Which automaton recognizes Context-Free Languages?",
    options: ["Turing Machine", "Pushdown Automaton", "Finite Automaton", "Linear Bounded Automaton"],
    answer: 1,
    explanation: "Context-Free Languages are recognized by Pushdown Automata (PDA), which use a stack to track nested structures like matching parentheses.",
  },
  {
    q: "The language L = {aⁿbⁿ | n ≥ 0} belongs to which class?",
    options: ["Regular", "Context-Free", "Context-Sensitive", "Recursively Enumerable only"],
    answer: 1,
    explanation: "aⁿbⁿ is the classic Context-Free Language, generated by S → aSb | ε. It requires counting, which a finite automaton cannot do.",
  },
  {
    q: "Which grammar type has productions of the form A → aB or A → a?",
    options: ["Type-0", "Type-1", "Type-2", "Type-3"],
    answer: 3,
    explanation: "Type-3 (Regular) grammars use right-linear productions: A → aB (variable followed by terminal) or A → a (just a terminal).",
  },
  {
    q: "Which containment relationship is CORRECT?",
    options: [
      "Regular ⊃ Context-Free",
      "Context-Free ⊃ Context-Sensitive",
      "Regular ⊂ Context-Free ⊂ Context-Sensitive ⊂ RE",
      "Context-Sensitive = Recursively Enumerable",
    ],
    answer: 2,
    explanation: "The Chomsky Hierarchy shows strict containment: Regular ⊂ CFL ⊂ CSL ⊂ RE. Every regular language is CFL, every CFL is CSL, and every CSL is RE.",
  },
  {
    q: "Context-Sensitive grammars require that productions are:",
    options: [
      "Always length-decreasing",
      "Non-contracting (right side ≥ left side in length)",
      "Always of the form A → BC",
      "Restricted to a single terminal",
    ],
    answer: 1,
    explanation: "CSG productions satisfy |αγβ| ≥ |αAβ|, meaning the right-hand side is never shorter than the left. This makes them non-contracting.",
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("hierarchy");
  const [selectedType, setSelectedType] = useState(null);
  const [explorerType, setExplorerType] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const handleAnswer = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    setShowExplanation(true);
    if (idx === QUIZ_QUESTIONS[quizIndex].answer) setScore((s) => s + 1);
  };

  const nextQuestion = () => {
    if (quizIndex + 1 >= QUIZ_QUESTIONS.length) {
      setQuizDone(true);
    } else {
      setQuizIndex((i) => i + 1);
      setSelected(null);
      setShowExplanation(false);
    }
  };

  const restartQuiz = () => {
    setQuizIndex(0);
    setSelected(null);
    setShowExplanation(false);
    setScore(0);
    setQuizDone(false);
  };

  const sel = selectedType !== null ? TYPES.find((t) => t.id === selectedType) : null;
  const expType = TYPES[explorerType];
  const q = QUIZ_QUESTIONS[quizIndex];

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="header">
          <div className="header-badge">Theory of Automata & Formal Languages</div>
          <h1>Chomsky Hierarchy</h1>
          <p>Interactive visualization of formal language classification</p>
        </div>

        <div className="tabs">
          {[
            { id: "hierarchy", label: "⬡ Hierarchy" },
            { id: "compare", label: "⚖ Compare" },
            { id: "explorer", label: "∑ Grammar Explorer" },
            { id: "quiz", label: "✦ Quiz" },
          ].map((t) => (
            <button
              key={t.id}
              className={`tab-btn ${activeTab === t.id ? "active" : ""}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="content">
          {/* ── HIERARCHY TAB ── */}
          {activeTab === "hierarchy" && (
            <div className="hierarchy-wrap">
              <div className="rings-container">
                {[0, 1, 2, 3].map((id) => {
                  const t = TYPES[id];
                  return (
                    <div
                      key={id}
                      className={`ring ring-${id} ${selectedType === id ? "selected" : ""}`}
                      style={selectedType === id ? { boxShadow: `0 0 30px ${t.color}40` } : {}}
                      onClick={() => setSelectedType(selectedType === id ? null : id)}
                    >
                      <span className="ring-label">{t.short}</span>
                    </div>
                  );
                })}
              </div>

              {sel ? (
                <div className="detail-panel" style={{ borderColor: `${sel.color}30` }}>
                  <h2 style={{ color: sel.color }}>{sel.name}</h2>
                  <span
                    className="type-badge"
                    style={{ background: sel.colorLight, color: sel.color, border: `1px solid ${sel.color}40` }}
                  >
                    {sel.short}
                  </span>
                  <p style={{ color: "#94a3b8", fontSize: 13, marginBottom: 18, lineHeight: 1.6 }}>{sel.desc}</p>
                  <div className="detail-grid">
                    <div className="detail-card">
                      <div className="label">Automaton</div>
                      <div className="value" style={{ color: sel.color }}>{sel.automaton}</div>
                    </div>
                    <div className="detail-card">
                      <div className="label">Production Form</div>
                      <div className="value" style={{ fontSize: 11 }}>{sel.production}</div>
                    </div>
                    <div className="detail-card" style={{ gridColumn: "1/-1" }}>
                      <div className="label">Closure Properties</div>
                      <div className="value" style={{ fontSize: 11, color: "#94a3b8" }}>{sel.closure}</div>
                    </div>
                  </div>
                  <div className="label" style={{ fontFamily: "JetBrains Mono", fontSize: 10, textTransform: "uppercase", letterSpacing: 1, color: "#64748b", marginBottom: 10 }}>Examples</div>
                  <div className="examples-list">
                    {sel.examples.map((ex, i) => (
                      <span key={i} className="example-tag" style={{ borderColor: `${sel.color}30`, color: sel.color }}>{ex}</span>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="hint-text">← Click any ring to explore that language class</p>
              )}
            </div>
          )}

          {/* ── COMPARE TAB ── */}
          {activeTab === "compare" && (
            <div className="compare-grid">
              {TYPES.slice().reverse().map((t) => (
                <div key={t.id} className="compare-card" style={{ borderTopColor: t.color }}>
                  <h3 style={{ color: t.color }}>{t.name}</h3>
                  <span className="type-label">{t.short}</span>
                  {[
                    { key: "Automaton", val: t.automaton },
                    { key: "Production", val: t.production },
                    { key: "Closure", val: t.closure },
                  ].map(({ key, val }) => (
                    <div className="compare-row" key={key}>
                      <div className="key">{key}</div>
                      <div className="val">{val}</div>
                    </div>
                  ))}
                  <div className="compare-row">
                    <div className="key">Examples</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
                      {t.examples.slice(0, 2).map((ex, i) => (
                        <span key={i} className="example-tag" style={{ fontSize: 11 }}>{ex}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── GRAMMAR EXPLORER TAB ── */}
          {activeTab === "explorer" && (
            <div>
              <div className="explorer-tabs">
                {TYPES.slice().reverse().map((t) => (
                  <button
                    key={t.id}
                    className={`exp-tab ${explorerType === t.id ? "active" : ""}`}
                    style={explorerType === t.id ? { borderColor: t.color, color: t.color } : {}}
                    onClick={() => setExplorerType(t.id)}
                  >
                    {t.short} — {t.name.split(" ")[0]}
                  </button>
                ))}
              </div>

              <div className="explorer-content">
                <h2 style={{ color: expType.color }}>{expType.name}</h2>
                <span
                  style={{
                    display: "inline-block",
                    fontFamily: "JetBrains Mono",
                    fontSize: 11,
                    padding: "3px 10px",
                    borderRadius: 20,
                    background: expType.colorLight,
                    color: expType.color,
                    marginBottom: 12,
                  }}
                >
                  {expType.automaton}
                </span>
                <p className="desc">{expType.desc}</p>

                <div className="production-box">
                  <div className="prod-label">Production Rules</div>
                  {expType.rules.map((r, i) => (
                    <div key={i} style={{ marginBottom: 10 }}>
                      <div className="prod-rule">
                        <span>{r.rule}</span>
                      </div>
                      <div style={{ fontFamily: "JetBrains Mono", fontSize: 11, color: "#64748b" }}>{r.note}</div>
                    </div>
                  ))}
                </div>

                <div className="prod-label" style={{ fontFamily: "JetBrains Mono", fontSize: 10, textTransform: "uppercase", letterSpacing: 1, color: "#64748b", marginBottom: 12 }}>
                  Annotated Examples
                </div>
                {expType.exampleDetails.map((ex, i) => (
                  <div className="example-block" key={i} style={{ borderColor: `${expType.color}30`, background: `${expType.colorLight}` }}>
                    <div className="ex-title" style={{ color: expType.color }}>{ex.title}</div>
                    <div className="ex-desc">{ex.desc}</div>
                  </div>
                ))}

                <div className="prod-label" style={{ fontFamily: "JetBrains Mono", fontSize: 10, textTransform: "uppercase", letterSpacing: 1, color: "#64748b", margin: "20px 0 12px" }}>
                  Notation Legend
                </div>
                <div className="notation-legend">
                  {[
                    { sym: "V", desc: "Set of variables (non-terminals)" },
                    { sym: "T", desc: "Set of terminals (alphabet)" },
                    { sym: "α, β", desc: "Strings over (V ∪ T)*" },
                    { sym: "γ", desc: "Non-empty string (V ∪ T)⁺" },
                    { sym: "A, B", desc: "Single variables ∈ V" },
                    { sym: "a, b", desc: "Single terminals ∈ T" },
                    { sym: "ε", desc: "Empty string (epsilon)" },
                    { sym: "→", desc: "Production / derivation step" },
                  ].map((item) => (
                    <div className="legend-item" key={item.sym}>
                      <div className="sym">{item.sym}</div>
                      <div className="sym-desc">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── QUIZ TAB ── */}
          {activeTab === "quiz" && (
            <div className="quiz-wrap">
              {quizDone ? (
                <div className="score-screen">
                  <div className="score-num">{score}/{QUIZ_QUESTIONS.length}</div>
                  <div className="score-label">Questions Correct</div>
                  <div className="score-msg">
                    {score === 5 ? "Perfect score! You've mastered the Chomsky Hierarchy." :
                      score >= 3 ? "Good understanding! Review the hierarchy diagram for any gaps." :
                        "Keep exploring — the Grammar Explorer tab will help!"}
                  </div>
                  <button className="restart-btn" onClick={restartQuiz}>↺ Restart Quiz</button>
                </div>
              ) : (
                <>
                  <div className="quiz-progress">
                    {QUIZ_QUESTIONS.map((_, i) => (
                      <div
                        key={i}
                        className={`progress-dot ${i < quizIndex ? "done" : i === quizIndex ? "current" : ""}`}
                      />
                    ))}
                  </div>
                  <div className="quiz-card">
                    <div className="quiz-num">Question {quizIndex + 1} of {QUIZ_QUESTIONS.length}</div>
                    <div className="quiz-q">{q.q}</div>
                    <div className="quiz-options">
                      {q.options.map((opt, i) => (
                        <button
                          key={i}
                          className={`quiz-option ${
                            selected !== null
                              ? i === q.answer
                                ? "correct"
                                : i === selected
                                  ? "wrong"
                                  : ""
                              : ""
                          }`}
                          onClick={() => handleAnswer(i)}
                          disabled={selected !== null}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {showExplanation && (
                      <div className="quiz-explanation">
                        💡 {q.explanation}
                      </div>
                    )}
                    {selected !== null && (
                      <button className="quiz-next" onClick={nextQuestion}>
                        {quizIndex + 1 === QUIZ_QUESTIONS.length ? "See Results →" : "Next Question →"}
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
