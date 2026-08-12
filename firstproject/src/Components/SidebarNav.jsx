import Avatar from "./ui/Avatar";

const navIcons = [
  { icon: "💬", active: false },
  { icon: "📹", active: true },
  { icon: "🔔", active: false },
  { icon: "⚡", active: false },
  { icon: "⚙️", active: false },
];

export default function SidebarNav() {
  return (
    <div style={{
      width: 64, display: "flex", flexDirection: "column",
      alignItems: "center", padding: "20px 0", gap: 8,
      background: "#141824", borderRight: "1px solid #1e2640",
      flexShrink: 0,
    }}>
      <div style={{
        fontSize: 22, fontWeight: 800, color: "#3b82f6",
        letterSpacing: "-2px", marginBottom: 16,
      }}>∧W</div>

      {navIcons.map((nav, i) => (
        <button key={i} className="icon-btn" style={{
          width: 44, height: 44, borderRadius: 12,
          background: nav.active ? "#1e3a6e" : "transparent",
          border: nav.active ? "1px solid #3b82f633" : "none",
          cursor: "pointer", fontSize: 18, transition: "all 0.2s",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>{nav.icon}</button>
      ))}

      <div style={{ marginTop: "auto" }}>
        <Avatar initials="ME" color="#6366f1" size={36} online={true} />
      </div>
    </div>
  );
}