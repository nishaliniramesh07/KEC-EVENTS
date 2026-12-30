import { useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import EventCard from "../components/EventCard";

export default function Home() {
  const navigate = useNavigate(); // programmatic navigation
  const { events } = useEvents();
  return (
    <>
      <header className="hero">
        <h1>Your events is happening. Get your pass.</h1>
        <p>Find events, book your seat and collect activity points.</p>
        <button onClick={() => navigate("/events")}>Browse events</button>
      </header>
      <div className = "he">
      <h2>Coming up next</h2>
      </div>
      <div className="grid">
        {events.slice(0, 2).map((e) => <EventCard key={e.id} event={e} />)}
      </div>
    </>
  );
}
