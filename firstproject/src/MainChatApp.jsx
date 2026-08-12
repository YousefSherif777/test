import { useState, useRef, useEffect } from "react";
import SidebarNav from "./components/SidebarNav";
import ContactsPanel from "./components/ContactsPanel";
import ChatHeader from "./components/ChatHeader";
import MessageBubble from "./components/MessageBubble";
import MessageInput from "./components/MessageInput";
import RightPanel from "./components/RightPanel";

const contacts = [
  {
    id: 1, name: "Michael Payne", avatar: "MP", color: "#e57373",
    preview: "Nulla Lorem mollit cupidatat irure.", time: "09:12 AM", unread: true, online: false, section: "new"
  },
  {
    id: 2, name: "Cameron Williamson", avatar: "CW", color: "#81c784",
    preview: "But I, that am not shaped for sportive...", time: "08:55 AM", unread: true, online: true, section: "new"
  },
  {
    id: 3, name: "Brooklyn Simmons", avatar: "BS", color: "#64b5f6",
    preview: "He capers nimbly in a lady's chamber...", time: "06:24 AM", unread: false, online: true, section: "last", active: true
  },
  {
    id: 4, name: "Jenny Wilson", avatar: "JW", color: "#f06292",
    preview: "Nor made to court an amorous...", time: "Yesterday", unread: false, online: false, section: "last"
  },
  {
    id: 5, name: "Kristin Watson", avatar: "KW", color: "#ba68c8",
    preview: "Had repulsive dashwoods suspicion...", time: "Yesterday", unread: false, online: true, section: "last"
  },
  {
    id: 6, name: "Bessie Cooper", avatar: "BC", color: "#4db6ac",
    preview: "Kindness owns whatever betrayed", time: "Mon", unread: false, online: false, section: "last"
  },
  {
    id: 7, name: "Darlene Robertson", avatar: "DR", color: "#ffb74d",
    preview: "The quick brown fox...", time: "Sun", unread: false, online: false, section: "last"
  },
];

const initialMessages = [
  {
    id: 1, sender: "Jenny", type: "link-card", time: "08:20 AM",
    card: {
      title: "Design System Meeting",
      subtitle: "Teleport Link",
      url: "teleport.video/anywhereworks/any.people",
      avatars: ["#e57373", "#81c784", "#64b5f6", "#f06292"],
    }
  },
  {
    id: 2, sender: "Brooklyn", time: "06:24 AM",
    text: "Nothing, I'm just working on a our AD project. What about you?",
    own: false,
  },
  {
    id: 3, sender: "You", time: "08:32 AM",
    text: "Same here! Been working project for the past 5 hours despite of having so much to do",
    own: true,
  },
  {
    id: 4, sender: "Brooklyn", time: "09:48 AM",
    reactions: ["🔥", "👌"], own: false,
  },
  {
    id: 5, sender: "You", time: "09:52 AM",
    text: "In a laoreet purus. Integer turpis quam, laoreet id orci nec, ultrices lacinia nunc. Aliquam erat volutpat. Curabitur fringilla in purus eget egestas.",
    own: true,
  },
];

export default function MainChatApp() {
  const [activeContact, setActiveContact] = useState(contacts[2]);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function sendMessage() {
    if (!input.trim()) return;
    setMessages(prev => [...prev, {
      id: Date.now(), sender: "You", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      text: input.trim(), own: true,
    }]);
    setInput("");
    setTyping(true);
    setTimeout(() => setTyping(false), 3000);
  }

  return (
    <div style={{
      display: "flex", height: "100vh", width: "100%",
      background: "#141824",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      color: "#e2e8f0", overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #2d3550; border-radius: 4px; }
        .contact-row:hover { background: #1e2640 !important; }
        .icon-btn:hover { background: #1e2640 !important; }
        .send-btn:hover { background: #2563eb !important; transform: scale(1.05); }
        .file-item:hover { background: #1e2640 !important; }
        .join-btn:hover { background: #2563eb !important; }
      `}</style>

      <SidebarNav />
      <ContactsPanel 
        contacts={contacts}
        activeContact={activeContact}
        setActiveContact={setActiveContact}
      />
      
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <ChatHeader contact={activeContact} />
        
        <div style={{
          flex: 1, overflowY: "auto", padding: "20px 24px",
          display: "flex", flexDirection: "column", gap: 16,
          background: "linear-gradient(180deg, #141824 0%, #161b2e 100%)",
        }}>
          {messages.map(msg => (
            <MessageBubble key={msg.id} msg={msg} contact={activeContact} />
          ))}
          
          {typing && (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Avatar initials={activeContact.avatar} color={activeContact.color} size={32} />
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 13, color: "#3b82f6" }}>🖊️ {activeContact.name.split(" ")[0]}</span>
                <span style={{ fontSize: 13, color: "#64748b" }}>is typing...</span>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
        
        <MessageInput 
          input={input}
          setInput={setInput}
          sendMessage={sendMessage}
        />
      </div>
      
      <RightPanel />
    </div>
  );
}