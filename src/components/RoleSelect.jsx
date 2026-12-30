export default function RoleSelect({ role, setRole }) {
  return (
    <label>Role
      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="student">Student</option>
        <option value="admin">Admin</option>
      </select>
    </label>
  );
}
