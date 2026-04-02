import React, { useState, useContext } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import { QuizContext } from "../context/QuizContext";

const Quiz = ({ questions, endQuiz }) => {
  const { currentScore, setCurrentScore } = useContext(QuizContext);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);

  if (!questions || questions.length === 0) {
    return (
      <Card>
        <h2 className="question">No questions found in this category.</h2>
        <Button onClick={endQuiz}>Go Back</Button>
      </Card>
    );
  }

  const handleAnswer = (opt) => {
    if (selected) return; // Prevent multiple clicks
    setSelected(opt);
    if (opt === questions[current].answer) {
      setCurrentScore((prev) => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setSelected(null);
    } else {
      endQuiz();
    }
  };

  const getOptionClass = (opt) => {
    if (!selected) return "option animate-hover";
    if (opt === questions[current].answer) return "option correct animate-bounce";
    if (opt === selected && opt !== questions[current].answer) return "option incorrect animate-shake";
    return "option animate-hover";
  };

  return (
    <Card>
      <div className="top-bar">
        <span>Q {current + 1}/{questions.length}</span>
        <span>Score: {currentScore}</span>
      </div>

      <h2 className="question">{questions[current].question}</h2>

      <div className="options">
        {questions[current].options.map((opt, i) => (
          <button
            key={`${questions[current].id}-${i}`}
            onClick={() => handleAnswer(opt)}
            className={getOptionClass(opt)}
          >
            {opt}
          </button>
        ))}
      </div>

      {selected && (
        <Button className="next-btn animate-pulseHover" onClick={nextQuestion}>
          Next →
        </Button>
      )}
    </Card>
  );
};

export default Quiz;
