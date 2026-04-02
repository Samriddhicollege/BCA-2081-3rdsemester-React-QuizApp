import React, { useState, useContext, useEffect } from "react";
import "./App.css";

// Context
import { QuizProvider, QuizContext } from "./context/QuizContext";

// Hooks & Utils
import { useLocalStorage } from "./hooks/useLocalStorage";
import { initialQuestions } from "./utils/constants";

// Pages
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";

function AppContent() {
  const { currentScore, setCurrentScore } = useContext(QuizContext);

  // App Routing State
  const [screen, setScreen] = useState("home"); // home | quiz | result | manage
  
  // Quiz History LocalStorage
  const [quizHistory, setQuizHistory] = useLocalStorage("quizHistory", []);

  // Currently playing state
  const [currentQuestions, setCurrentQuestions] = useState([]);
  const [currentCategory, setCurrentCategory] = useState("");

  // All Categories available (Constants)
  const categories = Object.keys(initialQuestions);

  const startQuiz = (category) => {
    const questionsToPlay = initialQuestions[category] || [];
    
    setCurrentQuestions(questionsToPlay);
    setCurrentCategory(category);
    setCurrentScore(0);
    setScreen("quiz");
  };

  const endQuiz = () => {
    const newHistory = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      category: currentCategory,
      score: currentScore,
      total: currentQuestions.length
    };
    
    setQuizHistory([newHistory, ...quizHistory]);
    setScreen("result");
  };

  const restartQuiz = () => {
    setScreen("home");
    setCurrentScore(0);
    setCurrentQuestions([]);
  };

  // Conditional Rendering for 'pages'
  const renderScreen = () => {
    switch (screen) {
      case "home":
        return <Home startQuiz={startQuiz} categories={categories} quizHistory={quizHistory} />;
      case "quiz":
        return <Quiz questions={currentQuestions} endQuiz={endQuiz} />;
      case "result":
        return <Result restart={restartQuiz} />;
      default:
        return <Home startQuiz={startQuiz} categories={categories} quizHistory={quizHistory} />;
    }
  };

  return (
    <div className="app-container">
      {renderScreen()}
    </div>
  );
}

export default function App() {
  return (
    <QuizProvider>
      <AppContent />
    </QuizProvider>
  );
}
