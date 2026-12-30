import { useState } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";

export default function Register() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { getEvent, register, isRegistered, seatsLeft } = useEvents();
  const [student, setStudent] = useState({ name: "", roll: "" });
  const event = getEvent(eventId);

  // Redirect if registration is not possible
  if (!event || isRegistered(eventId) || seatsLeft(event) === 0)
    return <Navigate to="/my-passes" replace />;

  const change = (e) => setStudent({ ...student, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    await register(eventId, student);
    navigate("/my-passes", { replace: true });
  };

  return (
    <form className="panel" onSubmit={submit}>
      <h2>Register for {event.title}</h2>
      <label>Your name<input name="name" value={student.name} onChange={change} required /></label>
      <label>Roll number<input name="roll" value={student.roll} onChange={change} required /></label>
      <button>Get my pass</button>
    </form>
  );
}
