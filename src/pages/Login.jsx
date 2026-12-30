import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import RoleSelect from "../components/RoleSelect";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (await login(email, password, role)) {
      navigate("/", { replace: true }); 
    } else {
      setError("Wrong email, password or role.");
    }
  };

  return (
    <form className="panel auth" onSubmit={submit}>
      <h2>Login</h2>
      {error && <p className="warn">{error}</p>}
      <RoleSelect role={role} setRole={setRole} />
      <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
      <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
      <button>Login</button>
      <p>New here? <Link to="/signup">Create an account</Link></p>
    </form>
  );
}
