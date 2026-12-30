import { NavLink, useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { passes } = useEvents();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
    logout();
  };

  return (
    <nav>
      <strong>KEC Events</strong>
      <div>
        {user ? (
          <>
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/events">Events</NavLink>
            <NavLink to="/about">About</NavLink>
            {user.role === "student" && <NavLink to="/my-passes">My passes ({passes.length})</NavLink>}
            {user.role === "admin" && <NavLink to="/manage">Manage</NavLink>}
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/signup">Sign up</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
