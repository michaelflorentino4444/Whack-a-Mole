import { useGame } from "./GameContext";

// create a welcome page with elements
// add an onclick to the button then send to gamepage
// create an array of highscores from the game

export default function Welcome() {
  const { start, highScores } = useGame();

  return (
    <>
      <section className="welcome">
        <p>Welcome to Whack a Mole!</p>
        <p>Whack a mole to gain points.</p>
        <p>How many can you get?</p>
        <button onClick={start}>Click To Play</button>
      </section>
      <section className="highscores">
        <h2>High Scores</h2>
        <ul>
          {highScores.length > 0 ? (
            highScores.map((score, i) => <li key={i}>{score}</li>)
          ) : (
            <li>Nothing yet.. Play the game</li>
          )}
        </ul>
      </section>
    </>
  );
}
