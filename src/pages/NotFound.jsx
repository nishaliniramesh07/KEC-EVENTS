import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <section className="panel">
      <h2>404: page not found</h2>
      <button onClick={() => navigate("/")}>Go to home</button>
    </section>
  );
}
