import Avatar from "./ui/Avatar";

export default function MessageBubble({ msg, contact }) {
  if (msg.type === "link-card") {
    return (
      <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
        <Avatar initials="JW" color="#f06292" size={32} />
        <div>
          <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>
            <span style={{ color: "#94a3b8", fontWeight: 600 }}>{msg.sender}</span>
            {" "}Send Link{" "}
            <span>{msg.time}</span>
          </div>
          <div style={{
            background: "#1e2640", borderRadius: 14, padding: 14,
            border: "1px solid #2d3550", maxWidth: 340,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: "linear-gradient(135deg, #3b82f6, #6366f1)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
              }}>📡</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: "#f1f5f9" }}>{msg.card.title}</div>
                <div style={{ fontSize: 12, color: "#3b82f6" }}>{msg.card.subtitle}</div>
              </div>
              <div style={{ marginLeft: "auto", display: "flex" }}>
                {msg.card.avatars.map((col, i) => (
                  <div key={i} style={{
                    width: 22, height: 22, borderRadius: "50%",
                    background: col, border: "2px solid #1e2640",
                    marginLeft: i ? -6 : 0, fontSize: 10,
                  }} />
                ))}
              </div>
            </div>
            <div style={{
              marginTop: 10, padding: "8px 12px",
              background: "#141824", borderRadius: 8,
              display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
              <span style={{ fontSize: 12, color: "#64748b" }}>🔗 {msg.card.url}</span>
              <button className="join-btn" style={{
                background: "#3b82f6", border: "none", borderRadius: 8,
                padding: "6px 16px", color: "#fff", fontSize: 12,
                fontWeight: 600, cursor: "pointer", transition: "all 0.2s",
              }}>Join</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (msg.reactions) {
    return (
      <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
        <Avatar initials={contact.avatar} color={contact.color} size={32} />
        <div>
          <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>
            <span style={{ color: "#94a3b8", fontWeight: 600 }}>{msg.sender}</span>
            {" "}{msg.time}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {msg.reactions.map((r, i) => (
              <div key={i} style={{
                background: "#1e2640", border: "1px solid #2d3550",
                borderRadius: 20, padding: "6px 14px", fontSize: 20, cursor: "pointer",
              }}>{r}</div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (msg.own) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
        <div style={{
          maxWidth: "65%", background: "linear-gradient(135deg, #2563eb, #3b82f6)",
          borderRadius: "18px 18px 4px 18px", padding: "12px 16px",
          fontSize: 14, lineHeight: 1.5, color: "#fff",
          boxShadow: "0 4px 16px #3b82f633",
        }}>{msg.text}</div>
        <div style={{ fontSize: 11, color: "#475569" }}>
          {msg.time} · You
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
      <Avatar initials={contact.avatar} color={contact.color} size={32} />
      <div>
        <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>
          <span style={{ color: "#94a3b8", fontWeight: 600 }}>{msg.sender}</span>
          {" "}{msg.time}
        </div>
        <div style={{
          maxWidth: "65%", background: "#1e2640",
          border: "1px solid #2d3550",
          borderRadius: "4px 18px 18px 18px", padding: "12px 16px",
          fontSize: 14, lineHeight: 1.5, color: "#cbd5e1",
        }}>{msg.text}</div>
      </div>
    </div>
  );
}