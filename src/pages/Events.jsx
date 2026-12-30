import { useState } from "react";
import { useEvents } from "../context/EventContext";
import EventCard from "../components/EventCard";

export default function Events() {
  const { events } = useEvents();
  const [type, setType] = useState("All");
  const [search, setSearch] = useState("");

  const list = events.filter(
    (e) => (type === "All" || e.type === type) && e.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h2>All events</h2>
      <div className="filters">
        <input placeholder="Search events" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          {["All", "Technical", "Cultural", "Sports"].map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      {list.length === 0 && <p>No events match. Try another word or type.</p>}
      <div className="grid">
        {list.map((e) => <EventCard key={e.id} event={e} />)}
      </div>
    </>
  );
}
