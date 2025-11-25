import React from "react";
import { HashRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import SentenceShuffler from "./components/SentenceShuffler";
import GrammarGapGenerator from "./components/GrammarGapGenerator";

function App() {
  return (
    <Router>
      <div style={{ backgroundColor: "#FFF9E5", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
        {/* 네비게이션 바 */}
        <nav
          style={{
            padding: "10px 20px",
            backgroundColor: "#E5F3FF",
            display: "flex",
            gap: 20,
            borderBottom: "1px solid #ccc"
          }}
        >
          <NavLink
            to="/"
            end
            style={({ isActive }) => ({
              textDecoration: "none",
              fontWeight: isActive ? "bold" : "normal",
              color: isActive ? "#0055B8" : "#333"
            })}
          >
            랜덤 섞기
          </NavLink>

          <NavLink
            to="/gap"
            style={({ isActive }) => ({
              textDecoration: "none",
              fontWeight: isActive ? "bold" : "normal",
              color: isActive ? "#0055B8" : "#333"
            })}
          >
            빈칸문제
          </NavLink>
        </nav>

        {/* 페이지 라우팅 */}
        <div style={{ padding: 20 }}>
          <Routes>
            <Route path="/" element={<SentenceShuffler />} />
            <Route path="/gap" element={<GrammarGapGenerator />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;