import {createContext, useContext, useState} from "react";

const GameContext = createContext();

export function GameProvider({ children }) {
  const [gameState, setGameState] = useState("welcome");
  const [score, setScore] = useState(0);
  const [molePosition, setMolePosition] = useState(0);

  const getRandomHole = () => {
    const NUM_HOLES = 9;
    return Math.floor(Math.random() * NUM_HOLES);
  };

  const startGame = () => {
    setScore(0);
    setMolePosition(getRandomHole());
    setGameState("playing");
  };

  const moveMole = () => {
    setScore((prevScore) => prevScore + 1);
    setMolePosition(getRandomHole());
  };

  const restartGame = () => {
    setGameState("welcome");
  };

  const contextValue = {
    gameState,
    setGameState,
    score,
    setScore,
    molePosition,
    setMolePosition,
    startGame,
    moveMole,
    restartGame,
  };

  return <GameContext.Provider value={contextValue}>{children}</GameContext.Provider>;
}

export const useGame = () => useContext(GameContext);
