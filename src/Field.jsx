import { useGame } from "./GameContext";

// collection of holes will be on the field
// map the field with an index with a mole

export default function Field() {
  const { field } = useGame();
  return (
    <ul className="field">
      {field.map((hasMole, i) => (
        <Hole key={i} hasMole={hasMole} />
      ))}
    </ul>
  );
}

// make a boolean with only 1 being true
// false represents holes and true is the mole

function Hole({ hasMole }) {
  const { whack } = useGame();
  if (hasMole) return <li onClick={whack} className="hole mole"></li>;
  return <li className="hole"></li>;
}
