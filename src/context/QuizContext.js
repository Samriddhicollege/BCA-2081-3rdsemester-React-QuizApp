import React, { createContext, useState } from "react";

// Create Context Object
export const QuizContext = createContext();

// Create a provider for components to consume and subscribe to changes
export const QuizProvider = ({ children }) => {
  const [username, setUsername] = useState("");
  const [currentScore, setCurrentScore] = useState(0);

  return (
    <QuizContext.Provider
      value={{
        username,
        setUsername,
        currentScore,
        setCurrentScore,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};
