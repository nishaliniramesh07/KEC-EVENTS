import { useState } from "react";
import { NavLink, Outlet, useNavigate, useParams } from "react-router-dom";
import { useEvents } from "../context/EventContext";

export default function Manage() {
  return (
    <section className="panel">
      <div className="tabs">
        <NavLink to="/manage" end>All events</NavLink>
        <NavLink to="/manage/new">Add event</NavLink>
      </div>
      <Outlet />
    </section>
  );
}

export function ManageList() {
  const { events, deleteEvent } = useEvents();
  const navigate = useNavigate();

  const remove = (event) => {
    if (window.confirm(`Delete ${event.title}?`)) deleteEvent(event.id);
  };

  return events.map((e) => (
    <div className="row" key={e.id}>
      <b>{e.title}</b>
      <span>
        <button onClick={() => navigate(`/manage/edit/${e.id}`)}>Edit</button>
        <button className="plain" onClick={() => remove(e)}>Delete</button>
      </span>
    </div>
  ));
}

const empty = { title: "", type: "Technical", date: "", time: "", venue: "", seats: 50, points: 10, about: "" };

// The same form is used to add and to edit
export function EventForm() {
  const { eventId } = useParams();
  const { getEvent, addEvent, updateEvent } = useEvents();
  const navigate = useNavigate();
  const [form, setForm] = useState(() => getEvent(eventId) || empty);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const data = { ...form, seats: Number(form.seats), points: Number(form.points) };
    if (eventId) await updateEvent(eventId, data);
    else await addEvent(data);
    navigate("/manage");
  };

  const input = (label, name, type = "text") => (
    <label>{label}<input name={name} type={type} value={form[name]} onChange={change} required /></label>
  );

  return (
    <form onSubmit={submit}>
      {input("Title", "title")}
      <label>Type
        <select name="type" value={form.type} onChange={change}>
          <option>Technical</option>
          <option>Cultural</option>
          <option>Sports</option>
        </select>
      </label>
      {input("Date", "date", "date")}
      {input("Time", "time", "time")}
      {input("Venue", "venue")}
      {input("Seats", "seats", "number")}
      {input("Activity points", "points", "number")}
      {input("Description", "about")}
      <button>{eventId ? "Save changes" : "Add event"}</button>
    </form>
  );
}
