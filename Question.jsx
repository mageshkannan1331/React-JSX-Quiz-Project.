import React from "react";

function Question({ data, selected, onAnswer }) {
  return (
    <div className="question-box">
      <h3>{data.question}</h3>

      {data.options.map((option, index) => (
        <button
          key={index}
          className={selected === option ? "selected" : ""}
          onClick={() => onAnswer(data.id, option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default Question;