import React, { useContext } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import { QuizContext } from "../context/QuizContext";

const Result = ({ restart }) => {
  const { username, currentScore } = useContext(QuizContext);

  return (
    <Card>
      <h2 className="title">🎉 {username || "Player"}</h2>
      <p className="subtitle">Your Score: {currentScore}</p>
      <Button onClick={restart} className="start-btn animate-pulseHover">
        Play Again
      </Button>
    </Card>
  );
};

export default Result;
