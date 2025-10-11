import { GameProvider, useGame } from "./GameContext";
import { useState, useEffect } from "react";
import "./App.css";

const Hole = ({ holeId }) => {
  const { molePosition, moveMole } = useGame();
  const hasMole = molePosition === holeId;

  const handleWhack = () => {
    if (hasMole) {
      moveMole();
    }
  };

  return (
    <div className={hasMole ? "hole mole" : "hole"} onClick={handleWhack}></div>
  );
};

const AppContent = () => {
  const { gameState, score, startGame, restartGame } = useGame();
  console.log("Current gameState:", gameState);

  if (gameState === "welcome") {
    return (
      <div className="welcome-screen">
        <h1>Whack-a-Mole</h1>
        <p>Instructions: Click on the mole to whack it when it appears!</p>
        <button onClick={startGame}>Start Game</button>
      </div>
    );
  }
  if (gameState === "playing") {
    return (
      <div className="game-board">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((holeId) => (
          <Hole key={holeId} holeId={holeId} />
        ))}

        <div>Score: {score}</div>
        <button onClick={restartGame}>Restart</button>
      </div>
    );
  }
};

function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}

export default App;
