import { NavLink, Outlet } from "react-router-dom";

export default function About() {
  return ( 
    <section className="panel">
      <div className="tabs">
        <NavLink to="/about" end>Our college</NavLink>
        <NavLink to="/about/contact">Contact</NavLink>
      </div>
      <Outlet />
    </section>
  );
}

export const College = () => <p>KEC Events brings every college event into one place.</p>;
export const Contact = () => <p>Email the event cell at kecevents@kongu.edu, Ph.no: 89475 65285</p>;
