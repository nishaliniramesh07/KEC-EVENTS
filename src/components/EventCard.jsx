import { Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";

export default function EventCard({ event }) {
  const { seatsLeft } = useEvents();
  return (
    <div className="card">
      <span className="tag">{event.type}</span>
      <h3>{event.title}</h3>
      <p>Date: {event.date}</p>
      <p>Time: {event.time}</p>
      <p>Venue: {event.venue}</p>
      <p>Seats left: {seatsLeft(event)}</p>
      <Link to={`/events/${event.id}`} className="link-button">View details</Link>
    </div>
  );
}
