import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Register from "./pages/Register";
import MyPasses from "./pages/MyPasses";
import About, { College, Contact } from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Manage, { ManageList, EventForm } from "./pages/Manage";
import NotFound from "./pages/NotFound";

export default function App() {
  const { user } = useAuth();

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          {/* Open to everyone */}
          <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
          <Route path="/signup" element={user ? <Navigate to="/" replace /> : <Signup />} />

          {/* Everything inside this needs login */}
          <Route element={<ProtectedRoute><Outlet /></ProtectedRoute>}>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />

            {/* Dynamic routes */}
            <Route path="/events/:eventId" element={<EventDetails />} />
            <Route path="/events/:eventId/register" element={<ProtectedRoute role="student"><Register /></ProtectedRoute>} />
            <Route path="/my-passes" element={<ProtectedRoute role="student"><MyPasses /></ProtectedRoute>} />

            {/* Nested routes */}
            <Route path="/manage" element={<ProtectedRoute role="admin"><Manage /></ProtectedRoute>}>
              <Route index element={<ManageList />} />
              <Route path="new" element={<EventForm />} />
              <Route path="edit/:eventId" element={<EventForm key="edit" />} />
            </Route>
            <Route path="/about" element={<About />}>
              <Route index element={<College />} />
              <Route path="contact" element={<Contact />} />
            </Route>
          </Route>

          {/* Wildcard route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}