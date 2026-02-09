import { useGame } from "./GameContext";

// make a function for score, time, and stop
// add elements to keep track of score and time
// add a button with a onclick to restart the game

export default function ScoreBoard() {
  const { score, time, stop } = useGame();
  return (
    <div className="scoreboard">
      <p>Score: {score}</p>
      <p>Time: {time}</p>
      <button onClick={stop}>Restart</button>
    </div>
  );
}
