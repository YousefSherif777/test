import Avatar from "./ui/Avatar";

export default function ContactRow({ c, active, onClick }) {
  return (
    <div className="contact-row" onClick={onClick} style={{
      display: "flex", alignItems: "center", gap: 12,
      padding: "10px 10px", borderRadius: 14, cursor: "pointer",
      background: active ? "linear-gradient(135deg, #1e3a6e, #1a2d5a)" : "transparent",
      border: active ? "1px solid #3b82f633" : "1px solid transparent",
      marginBottom: 4, transition: "all 0.2s",
    }}>
      <Avatar initials={c.avatar} color={c.color} size={42} online={c.online} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontWeight: 600, fontSize: 13.5,
          color: active ? "#f1f5f9" : "#cbd5e1",
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
        }}>{c.name}</div>
        <div style={{
          fontSize: 12, color: "#64748b",
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
          marginTop: 2,
        }}>{c.preview}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4, flexShrink: 0 }}>
        <span style={{ fontSize: 10, color: "#475569" }}>{c.time}</span>
        {c.unread && (
          <div style={{
            width: 8, height: 8, borderRadius: "50%",
            background: "#3b82f6", boxShadow: "0 0 6px #3b82f6aa",
          }} />
        )}
      </div>
    </div>
  );
}