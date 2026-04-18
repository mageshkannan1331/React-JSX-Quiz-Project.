import React from "react";

function ScoreBoard({ score, total }) {
  return (
    <div className="score-box">
      <h2>
        Score: {score} / {total}
      </h2>
    </div>
  );
}

export default ScoreBoard;