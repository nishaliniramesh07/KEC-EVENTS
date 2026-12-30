import { createContext, useContext, useState, useEffect } from "react";
import { api } from "../api";
import { useAuth } from "./AuthContext";

const EventContext = createContext();

export function EventProvider({ children }) {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [allPasses, setAllPasses] = useState([]);
  const [status, setStatus] = useState("Loading...");

  // READ: get data from db.json when the app opens
  useEffect(() => {
    Promise.all([api("/events"), api("/registrations")])
      .then(([eventList, passList]) => {
        setEvents(eventList);
        setAllPasses(passList);
        setStatus("");
      })
      .catch(() => setStatus("Cannot reach the server. Run: npm run server"));
  }, []);

  // CREATE
  const addEvent = async (data) => {
    const saved = await api("/events", "POST", data);
    setEvents([...events, saved]);
  };

  // UPDATE
  const updateEvent = async (id, data) => {
    const saved = await api(`/events/${id}`, "PATCH", data);
    setEvents(events.map((e) => (e.id === id ? saved : e)));
  };

  // DELETE (the event and its registrations)
  const deleteEvent = async (id) => {
    await api(`/events/${id}`, "DELETE");
    setEvents(events.filter((e) => e.id !== id));
    setAllPasses(allPasses.filter((p) => p.eventId !== id));
  };

  // Only the logged in student's passes
  const passes = allPasses.filter((p) => p.email === user?.email);

  const register = async (eventId, student) => {
    const code = "KEC-" + eventId + "-" + Math.floor(1000 + Math.random() * 9000);
    const saved = await api("/registrations", "POST", { ...student, eventId, code, email: user.email });
    setAllPasses([...allPasses, saved]);
  };

  const cancel = async (code) => {
    const pass = allPasses.find((p) => p.code === code);
    await api(`/registrations/${pass.id}`, "DELETE");
    setAllPasses(allPasses.filter((p) => p.code !== code));
  };

  const getEvent = (id) => events.find((e) => e.id === id);
  const isRegistered = (id) => passes.some((p) => p.eventId === id);
  const seatsLeft = (event) =>
    event.seats - allPasses.filter((p) => p.eventId === event.id).length;

  // Another registered event on the same date and time
  const findClash = (event) =>
    events.find((e) => e.id !== event.id && e.date === event.date && e.time === event.time && isRegistered(e.id));

  const value = { addEvent, updateEvent, deleteEvent, events, passes, register, cancel, getEvent, isRegistered, seatsLeft, findClash };
  if (status) return <p style={{ padding: 24 }}>{status}</p>;
  return <EventContext.Provider value={value}>{children}</EventContext.Provider>;
}

export const useEvents = () => useContext(EventContext);
