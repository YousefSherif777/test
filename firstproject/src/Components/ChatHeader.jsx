import Avatar from "./Avatar";

export default function ChatHeader({ contact }) {
  const actionButtons = ["📹", "📁", "📞", "🔇", "🖥️"];

  return (
    <div style={{
      padding: "16px 24px", display: "flex", alignItems: "center", gap: 14,
      background: "#181d2e", borderBottom: "1px solid #1e2640", flexShrink: 0,
    }}>
      <Avatar initials={contact.avatar} color={contact.color} size={44} online={contact.online} />
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: 16, color: "#f1f5f9" }}>{contact.name}</div>
        <div style={{ fontSize: 12, color: "#4ade80" }}>{contact.online ? "Online" : "Offline"}</div>
      </div>
      <div style={{ display: "flex", gap: 4 }}>
        {actionButtons.map((icon, i) => (
          <button key={i} className="icon-btn" style={{
            background: "transparent", border: "none",
            width: 38, height: 38, borderRadius: 10,
            cursor: "pointer", fontSize: 16, color: "#64748b",
            transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center",
          }}>{icon}</button>
        ))}
      </div>
    </div>
  );
}