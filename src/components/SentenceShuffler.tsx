import React, { useState } from "react";

// 완전 랜덤 섞기
function shuffleArray(arr: string[]) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// 쉬운 버전: 일부만 섞기 (30% 정도)
function easyShuffleArray(arr: string[]) {
  const newArr = [...arr];
  const swapCount = Math.max(1, Math.floor(arr.length * 0.3)); // 30%만 섞음
  for (let i = 0; i < swapCount; i++) {
    const idx1 = Math.floor(Math.random() * arr.length);
    let idx2 = Math.floor(Math.random() * arr.length);
    while (idx2 === idx1) idx2 = Math.floor(Math.random() * arr.length);
    [newArr[idx1], newArr[idx2]] = [newArr[idx2], newArr[idx1]];
  }
  return newArr;
}

const SentenceShuffler: React.FC = () => {
  const [inputText, setInputText] = useState("");
  const [results, setResults] = useState<string[]>([]);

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

  const handleShuffle = (easy: boolean = false) => {
    const sentences = inputText
      .split("\n")
      .map(s => s.trim())
      .filter(Boolean);

    const shuffled = sentences.map(sentence => {
      // 문장 끝 문장부호 처리
      const endsWithPunct = /[.!?]$/.test(sentence);
      let punct = "";
      let sentenceBody = sentence;

      if (endsWithPunct) {
        punct = sentence.slice(-1);
        sentenceBody = sentence.slice(0, -1);
      }

      // 큰따옴표 내용 추출
      const quoteMatches = sentenceBody.match(/"[^"]*"/g) || [];
      let tempSentence = sentenceBody;
      quoteMatches.forEach((q, idx) => {
        tempSentence = tempSentence.replace(q, `__QUOTE${idx}__`);
      });

      // 단어 분리
      const words = tempSentence
        .replace(/[.,!?]/g, "")
        .split(" ")
        .filter(Boolean);

      // 큰따옴표 내용 복원
      const finalWords = words.map(w => {
        if (/__QUOTE\d+__/.test(w)) {
          const idx = parseInt(w.match(/\d+/)![0]);
          return quoteMatches[idx];
        }
        return w;
      });

      // 마지막 단어에 문장 부호 붙이기
      if (punct && finalWords.length > 0) {
        finalWords[finalWords.length - 1] += punct;
      }

      // 난이도에 따라 섞기
      return easy
        ? easyShuffleArray(finalWords).join(" / ")
        : shuffleArray(finalWords).join(" / ");
    });

    setResults(shuffled);
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <h2 style={{ color: "#0055B8" }}>영어 문장 단어 랜덤 섞기</h2>

      <textarea
        rows={8}
        placeholder="문장을 여러 줄로 입력하세요"
        style={{
          width: "100%",
          marginBottom: 10,
          padding: 10,
          borderRadius: 8,
          border: "1px solid #ccc",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          fontSize: 16
        }}
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />

      <div style={{ marginBottom: 20 }}>
        <button onClick={() => handleShuffle(false)} style={{
      ...buttonStyle,
      backgroundColor: "#FF9999", // 어려움: 연한 빨강
    }}>
          단어 섞기 (어려움)
        </button>
        <button onClick={() => handleShuffle(true)} style={{ ...buttonStyle, marginLeft: 10 }}>
          단어 섞기 (쉬움)
        </button>
      </div>

      <h3 style={{ color: "#0055B8" }}>결과</h3>
      <div style={{
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 8,
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
      }}>
        {results.map((line, idx) => (
          <p key={idx} style={{ margin: 5, fontSize: 16, color: "#333" }}>{line}</p>
        ))}
      </div>
    </div>
  );
};

export default SentenceShuffler;
