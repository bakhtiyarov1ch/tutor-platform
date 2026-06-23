export default function TutorCard({ tutor }) {
  return (
    <div style={{ background: "white", borderRadius: 24, padding: 20, boxShadow: "0 10px 30px rgba(15,23,42,0.06)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <div>
          <h3 style={{ margin: "0 0 6px", fontSize: 20 }}>{tutor.name}</h3>
          <p style={{ margin: 0, color: "#64748b" }}>Subject: {tutor.subject}</p>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontWeight: 700, color: "#f59e0b" }}>⭐ {tutor.rating}</div>
          <button style={{ marginTop: 8, border: 0, background: "#111827", color: "white", borderRadius: 999, padding: "8px 12px", cursor: "pointer" }}>Book lesson</button>
        </div>
      </div>
    </div>
  );
}