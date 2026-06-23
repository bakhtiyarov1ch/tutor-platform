export default function Filter({ setSubject, setSort }) {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <label style={{ display: "grid", gap: 6 }}>
        <span style={{ fontSize: 13, color: "#64748b" }}>Subject</span>
        <select onChange={(e) => setSubject(e.target.value)} style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #e2e8f0" }}>
          <option value="">All</option>
          <option value="Math">Math</option>
          <option value="English">English</option>
          <option value="Physics">Physics</option>
        </select>
      </label>

      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setSort("asc")} style={{ flex: 1, border: "1px solid #e2e8f0", background: "white", borderRadius: 12, padding: "10px 12px", cursor: "pointer" }}>Rating ↑</button>
        <button onClick={() => setSort("desc")} style={{ flex: 1, border: "1px solid #e2e8f0", background: "white", borderRadius: 12, padding: "10px 12px", cursor: "pointer" }}>Rating ↓</button>
      </div>
    </div>
  );
}