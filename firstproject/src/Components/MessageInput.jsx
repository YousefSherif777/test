export default function MessageInput({ input, setInput, sendMessage }) {
  return (
    <div style={{
      padding: "16px 24px", display: "flex", alignItems: "center", gap: 12,
      background: "#181d2e", borderTop: "1px solid #1e2640", flexShrink: 0,
    }}>
      <button className="icon-btn" style={{
        width: 42, height: 42, borderRadius: 12,
        background: "#1e2640", border: "none", cursor: "pointer",
        fontSize: 20, color: "#64748b", flexShrink: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>+</button>

      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === "Enter" && sendMessage()}
        placeholder="Type something..."
        style={{
          flex: 1, background: "#1e2640",
          border: "1.5px solid #3b82f6",
          borderRadius: 14, padding: "12px 18px",
          color: "#e2e8f0", fontSize: 14,
          outline: "none", fontFamily: "inherit",
        }}
      />

      <button className="send-btn" onClick={sendMessage} style={{
        width: 42, height: 42, borderRadius: 12,
        background: "#3b82f6", border: "none", cursor: "pointer",
        fontSize: 18, color: "#fff", flexShrink: 0,
        transition: "all 0.2s",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>↑</button>
    </div>
  );
}