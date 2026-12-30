import { Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";

export default function MyPasses() {
  const { passes, getEvent, cancel } = useEvents();
  const points = passes.reduce((sum, p) => sum + getEvent(p.eventId).points, 0);

  if (passes.length === 0)
    return <p>No passes yet. <Link to="/events">Pick an event</Link>.</p>;

  return (
    <>
      <h2>My passes: {points} activity points</h2>
      <div className="grid">
        {passes.map((p) => (
          <div className="panel pass" key={p.code}>
            <h3>{getEvent(p.eventId).title}</h3>
            <p>{p.name} ({p.roll})</p>
            <code>{p.code}</code>
            <button className="plain" onClick={() => cancel(p.code)}>Cancel pass</button>
          </div>
        ))}
      </div>
    </>
  );
}
