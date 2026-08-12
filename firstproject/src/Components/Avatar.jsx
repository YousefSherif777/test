export default function Avatar({ initials, color, size = 40, online = false }) {
  return (
    <div style={{ position: "relative", display: "inline-block", flexShrink: 0 }}>
      <div style={{
        width: size, height: size, borderRadius: "50%",
        background: `linear-gradient(135deg, ${color}cc, ${color})`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: size * 0.35, fontWeight: 700, color: "#fff",
        fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.02em",
        boxShadow: `0 2px 8px ${color}44`,
      }}>
        {initials}
      </div>
      {online && (
        <div style={{
          position: "absolute", bottom: 1, right: 1,
          width: size * 0.28, height: size * 0.28,
          background: "#4ade80", borderRadius: "50%",
          border: "2px solid #1e2233",
        }} />
      )}
    </div>
  );
}