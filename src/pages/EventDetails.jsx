import { useParams, useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import { useAuth } from "../context/AuthContext";
import NotFound from "./NotFound";

export default function EventDetails() {
  const { eventId } = useParams(); 
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getEvent, isRegistered, seatsLeft, findClash } = useEvents();
  const event = getEvent(eventId);

  if (!event) return <NotFound />;
  const clash = findClash(event);
  const done = isRegistered(event.id);

  return (
    <section className="panel">
      <h2>{event.title}</h2>
      <p>{event.about}</p>
      <p>{event.date}, {event.time}, {event.venue}</p>
      <p>{event.points} activity points. {seatsLeft(event)} seats left.</p>
      {clash && <p className="warn">Clash: you already booked {clash.title} at this time.</p>}
      {user?.role !== "admin" && (
      <button disabled={done || seatsLeft(event) === 0} onClick={() => navigate("register")}>
        {done ? "Already registered" : seatsLeft(event) === 0 ? "Event full" : "Register"}
      </button>
      )}
      <button className="plain" onClick={() => navigate(-1)}>Go back</button>
    </section>
  );
}
