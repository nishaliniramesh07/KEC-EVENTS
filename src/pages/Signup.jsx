import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import RoleSelect from "../components/RoleSelect";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (await signup(name, email, password, role)) {
      navigate("/", { replace: true }); // always open Home
    } else {
      setError("This email already has an account. Please login.");
    }
  };

  return (
    <form className="panel auth" onSubmit={submit}>
      <h2>Sign up</h2>
      {error && <p className="warn">{error}</p>}
      <RoleSelect role={role} setRole={setRole} />
      <label>Name<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
      <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
      <label>Password<input type="password" minLength="6" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
      <button>Create account</button>
      <p>Have an account? <Link to="/login">Login</Link></p>
    </form>
  );
}
