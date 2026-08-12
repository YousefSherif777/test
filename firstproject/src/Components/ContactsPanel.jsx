import { useState } from "react";
import ContactRow from "./sidebar/ContactRow";

export default function ContactsPanel({ contacts, activeContact, setActiveContact }) {
  const [newMsgOpen, setNewMsgOpen] = useState(true);
  const [lastMsgOpen, setLastMsgOpen] = useState(true);

  const newContacts = contacts.filter(c => c.section === "new");
  const lastContacts = contacts.filter(c => c.section === "last");

  return (
    <div style={{
      width: 280, display: "flex", flexDirection: "column",
      background: "#181d2e", borderRight: "1px solid #1e2640", flexShrink: 0,
    }}>
      <div style={{ padding: "20px 20px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#f1f5f9" }}>Chats</h1>
        <button className="icon-btn" style={{
          background: "transparent", border: "none",
          width: 36, height: 36, borderRadius: 10,
          cursor: "pointer", fontSize: 18, color: "#94a3b8",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>🔍</button>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "0 12px" }}>
        <div style={{ marginBottom: 8 }}>
          <button onClick={() => setNewMsgOpen(v => !v)} style={{
            background: "none", border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            width: "100%", padding: "8px 8px", color: "#64748b",
            fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase",
          }}>
            New Messages
            <span style={{ transform: newMsgOpen ? "rotate(0deg)" : "rotate(-90deg)", transition: "0.2s", fontSize: 14 }}>⌄</span>
          </button>
          {newMsgOpen && newContacts.map(c => (
            <ContactRow key={c.id} c={c} active={activeContact.id === c.id} onClick={() => setActiveContact(c)} />
          ))}
        </div>

        <div>
          <button onClick={() => setLastMsgOpen(v => !v)} style={{
            background: "none", border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            width: "100%", padding: "8px 8px", color: "#64748b",
            fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase",
          }}>
            Last Messages
            <span style={{ transform: lastMsgOpen ? "rotate(0deg)" : "rotate(-90deg)", transition: "0.2s", fontSize: 14 }}>⌄</span>
          </button>
          {lastMsgOpen && lastContacts.map(c => (
            <ContactRow key={c.id} c={c} active={activeContact.id === c.id} onClick={() => setActiveContact(c)} />
          ))}
        </div>
      </div>
    </div>
  );
}