import React, { useState } from "react";
import Question from "./Question";
import ScoreBoard from "./ScoreBoard";
import "./Quiz.css";

function Quiz() {
  const questions = [
    {
      id: 1,
      question: "What is the capital of India?",
      options: ["Delhi", "Mumbai", "Chennai", "Kolkata"],
      answer: "Delhi"
    },
    {
      id: 2,
      question: "Which language is used in React?",
      options: ["Python", "Java", "JavaScript", "C++"],
      answer: "JavaScript"
    },
    {
      id: 3,
      question: "2 + 2 = ?",
      options: ["3", "4", "5", "6"],
      answer: "4"
    }
  ];

  const [responses, setResponses] = useState({});
  const [score, setScore] = useState(0);

  const handleAnswer = (questionId, selectedOption) => {
    const updatedResponses = {
      ...responses,
      [questionId]: selectedOption
    };

    setResponses(updatedResponses);

    let newScore = 0;

    questions.forEach((q) => {
      if (updatedResponses[q.id] === q.answer) {
        newScore++;
      }
    });

    setScore(newScore);
  };

  return (
    <div className="quiz-container">
      <h1>Quiz App</h1>

      <ScoreBoard score={score} total={questions.length} />

      {questions.map((q) => (
        <Question
          key={q.id}
          data={q}
          selected={responses[q.id]}
          onAnswer={handleAnswer}
        />
      ))}
    </div>
  );
}

export default Quiz;