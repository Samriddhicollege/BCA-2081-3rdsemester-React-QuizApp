import React, { useContext } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import { QuizContext } from "../context/QuizContext";

const Home = ({ startQuiz, categories, quizHistory = [] }) => {
  const { username, setUsername } = useContext(QuizContext);
  const [selectedCategory, setSelectedCategory] = React.useState("GK");

  const handleStart = () => {
    if (!username.trim()) {
      alert("Please enter your name!");
      return;
    }
    startQuiz(selectedCategory);
  };

  return (
    <Card className="home-card">
      <h1 className="title">QuizMaster ✨</h1>
      <p className="subtitle">Select a category and start your quiz!</p>

      <input
        className="input"
        placeholder="Enter your name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <div className="category">
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={selectedCategory === cat ? "primary" : "secondary"}
            onClick={() => setSelectedCategory(cat)}
            className="category-btn"
          >
            {cat}
          </Button>
        ))}
      </div>

      <div className="home-actions">
        <Button onClick={handleStart} className="start-btn animate-pulseHover">
          Start Quiz 🚀
        </Button>
      </div>

      {quizHistory && quizHistory.length > 0 && (
        <div className="history-section animate-slideIn">
          <h3>Your Past Quizzes</h3>
          <ul className="history-list">
            {quizHistory.slice(0, 5).map((history) => (
              <li key={history.id} className="history-item">
                <span className="history-cat">{history.category}</span>
                <span className="history-score">{history.score}/{history.total}</span>
                <span className="history-date">{history.date}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
};

export default Home;
