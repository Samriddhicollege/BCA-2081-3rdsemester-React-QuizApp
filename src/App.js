import React, { useState } from "react";
import "./App.css";

const allQuestions = {
  GK: [
    { question: "What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Lisbon"], answer: "Paris" },
    { question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], answer: "Mars" },
    { question: "Who wrote 'Hamlet'?", options: ["Shakespeare", "Dickens", "Tolstoy", "Hemingway"], answer: "Shakespeare" },
    { question: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], answer: "Pacific" },
    { question: "In which year did World War II end?", options: ["1940", "1945", "1939", "1950"], answer: "1945" },
  ],
  Tech: [
    { question: "Which language runs in browser?", options: ["Java", "Python", "C", "JavaScript"], answer: "JavaScript" },
    { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Markup Language", "Hyperlinks Text Mark Language", "Hyper Tool Markup Language"], answer: "Hyper Text Markup Language" },
    { question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Control Style Sheets"], answer: "Cascading Style Sheets" },
    { question: "Which company developed React.js?", options: ["Google", "Facebook", "Microsoft", "Twitter"], answer: "Facebook" },
    { question: "What is the extension of JavaScript files?", options: [".js", ".java", ".jsx", ".ts"], answer: ".js" },
  ],
  Sports: [
    { question: "How many players in a football team?", options: ["9", "10", "11", "12"], answer: "11" },
    { question: "Which sport is known as the 'king of sports'?", options: ["Cricket", "Football", "Basketball", "Tennis"], answer: "Football" },
    { question: "How many rings are there in Olympic symbol?", options: ["3", "4", "5", "6"], answer: "5" },
    { question: "Which country hosted the 2016 Olympics?", options: ["China", "UK", "Brazil", "Japan"], answer: "Brazil" },
    { question: "How long is a marathon?", options: ["42 km", "40 km", "50 km", "35 km"], answer: "42 km" },
  ],
};

export default function QuizApp() {
  const [screen, setScreen] = useState("home");
  const [category, setCategory] = useState("GK");
  const [username, setUsername] = useState("");

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const startQuiz = () => {
    setQuestions(allQuestions[category]);
    setScreen("quiz");
  };

  const handleAnswer = (opt) => {
    if (selected) return;
    setSelected(opt);
    if (opt === questions[current].answer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setSelected(null);
    } else {
      setScreen("result");
    }
  };

  const restart = () => {
    setScreen("home");
    setCurrent(0);
    setScore(0);
    setSelected(null);
  };

  const getOptionClass = (opt) => {
    if (!selected) return "option animate-hover";
    if (opt === questions[current].answer) return "option correct animate-bounce";
    if (opt === selected && opt !== questions[current].answer) return "option incorrect animate-shake";
    return "option animate-hover";
  };

  return (
    <div className="app-container">
      {/* Home */}
      {screen === "home" && (
        <div className="card home-card animate-slideIn">
          <h1 className="title">QuizMaster ✨</h1>
          <p className="subtitle">Select a category and start your quiz!</p>

          <input className="input" placeholder="Enter your name" value={username} onChange={(e) => setUsername(e.target.value)} />

          <div className="category">
            {Object.keys(allQuestions).map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)} className={category === cat ? "active-btn" : "btn"}>{cat}</button>
            ))}
          </div>

          <button className="start-btn animate-pulseHover" onClick={startQuiz}>Start Quiz 🚀</button>
        </div>
      )}

      {/* Quiz */}
      {screen === "quiz" && (
        <div className="card animate-slideIn">
          <div className="top-bar">
            <span>Q {current + 1}/{questions.length}</span>
            <span>Score: {score}</span>
          </div>

          <h2 className="question">{questions[current].question}</h2>

          <div className="options">
            {questions[current].options.map((opt, i) => (
              <button key={i} onClick={() => handleAnswer(opt)} className={getOptionClass(opt)}>{opt}</button>
            ))}
          </div>

          {selected && (
            <button className="next-btn animate-pulseHover" onClick={nextQuestion}>Next →</button>
          )}
        </div>
      )}

      {/* Result */}
      {screen === "result" && (
        <div className="card animate-slideIn">
          <h2 className="title">🎉 {username}</h2>
          <p className="subtitle">Score: {score}</p>
          <button className="start-btn animate-pulseHover" onClick={restart}>Play Again</button>
        </div>
      )}
    </div>
  );
}

