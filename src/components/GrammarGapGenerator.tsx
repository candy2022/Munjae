import React, { useState } from "react";

// 예시 문법 리스트
const ARTICLES = ["a", "an", "the"];
const AUXILIARIES = ["is","are","was","were","am","be","been","being","have","has","had","do","does","did"];
const MODALS = ["can","could","may","might","must","shall","should","will","would","ought"];
const PREPOSITIONS = ["in","on","at","by","for","with","about","against","between","into","through","during","before","after","above","below","to","from","up","down","of","off","over","under"];
const PRONOUNS = ["i","you","he","she","it","we","they","me","him","her","us","them"];

type GapSentence = {
  id: string;
  display: string;
  answers: string[];
};

function uuid() {
  return Math.random().toString(36).slice(2, 9);
}

export default function GrammarGapGenerator() {
  const [input, setInput] = useState(
    "She is reading a book.\nI can swim.\nWe went to the park yesterday."
  );
  const [gaps, setGaps] = useState<GapSentence[]>([]);
  const [showAnswers, setShowAnswers] = useState(false);

  const [options, setOptions] = useState({
    articles: true,
    auxiliaries: true,
    modals: true,
    prepositions: false,
    pronouns: false,
  });
const buttonStyle: React.CSSProperties = {
    padding: "10px 20px",
    borderRadius: 8,
    border: "none",
    backgroundColor: "#A3D2FF",
    color: "#333",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
  };
  // 빈칸 만들기
  const generateGaps = () => {
    const lines = input
      .split("\n")
      .map(l => l.trim())
      .filter(Boolean);

    const newGaps: GapSentence[] = lines.map(line => {
      let display = line;
      const answers: string[] = [];

      const words = line.split(/\b/);

      words.forEach((w) => {
        const lower = w.toLowerCase();
        let match = false;
        if (options.articles && ARTICLES.includes(lower)) match = true;
        else if (options.auxiliaries && AUXILIARIES.includes(lower)) match = true;
        else if (options.modals && MODALS.includes(lower)) match = true;
        else if (options.prepositions && PREPOSITIONS.includes(lower)) match = true;
        else if (options.pronouns && PRONOUNS.includes(lower)) match = true;

        if (match) {
          display = display.replace(w, "____");
          answers.push(w);
        }
      });

      return { id: uuid(), display, answers };
    });

    setGaps(newGaps);
    setShowAnswers(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>문법 빈칸 생성기</h2>

      <textarea
        rows={6}
        style={{ width: "100%", marginBottom: 10 }}
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div style={{ marginBottom: 10 }}>
        {Object.entries(options).map(([key, value]) => (
          <label key={key} style={{ marginRight: 10 }}>
            <input
              type="checkbox"
              checked={value as boolean}
              onChange={(e) => setOptions({ ...options, [key]: e.target.checked })}
            />{" "}
            {key}
          </label>
        ))}
      </div>

      <button onClick={generateGaps} style={{ ...buttonStyle, marginLeft: 10 }}>빈칸 생성</button>

      {gaps.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <label>
            <input
              type="checkbox"
              checked={showAnswers}
              onChange={() => setShowAnswers(!showAnswers)}
            />{" "}
            정답 보기
          </label>

          <ol>
            {gaps.map(g => (
              <li key={g.id} style={{ marginBottom: 10 }}>
                <span>{g.display}</span>
                {showAnswers && <span style={{ color: "blue" }}> ({g.answers.join(", ")})</span>}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
