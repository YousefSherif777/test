import { useState } from "react";

const sharedImages = [
  { color: "#1a6b8a", label: "Mountain lake" },
  { color: "#2d5a27", label: "Forest" },
  { color: "#6b4a1a", label: "Canyon" },
  { color: "#1a3d6b", label: "Ocean" },
  { color: "#3d1a6b", label: "Night sky" },
];

const sharedFiles = [
  { name: "Anywhere DS", icon: "🎨", color: "#f4b942" },
  { name: "Anytime", icon: "🎯", color: "#e84393" },
  { name: "Animation", icon: "🎬", color: "#3b82f6" },
];

export default function RightPanel() {
  const [imagesOpen, setImagesOpen] = useState(true);
  const [filesOpen, setFilesOpen] = useState(true);

  return (
    <div style={{
      width: 220, background: "#181d2e", borderLeft: "1px solid #1e2640",
      overflowY: "auto", padding: "16px 0", flexShrink: 0,
    }}>
      <div style={{ padding: "0 16px 12px" }}>
        <button onClick={() => setImagesOpen(v => !v)} style={{
          background: "none", border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          width: "100%", padding: "4px 0 10px", color: "#f1f5f9",
          fontSize: 14, fontWeight: 600,
        }}>
          <span>Images <span style={{ color: "#64748b", fontWeight: 400, fontSize: 12 }}>140 total</span></span>
          <span style={{ transform: imagesOpen ? "rotate(0deg)" : "rotate(-90deg)", transition: "0.2s", color: "#64748b" }}>⌄</span>
        </button>

        {imagesOpen && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            {sharedImages.slice(0, 4).map((img, i) => (
              <div key={i} style={{
                height: 72, borderRadius: 10,
                background: `linear-gradient(135deg, ${img.color}88, ${img.color})`,
                cursor: "pointer", position: "relative", overflow: "hidden",
              }}>
                {i === 3 && (
                  <div style={{
                    position: "absolute", inset: 0, background: "#000a",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 20, color: "#fff", fontWeight: 700,
                  }}>+</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ height: 1, background: "#1e2640", margin: "4px 0" }} />

      <div style={{ padding: "12px 16px" }}>
        <button onClick={() => setFilesOpen(v => !v)} style={{
          background: "none", border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          width: "100%", padding: "4px 0 10px", color: "#f1f5f9",
          fontSize: 14, fontWeight: 600,
        }}>
          <span>Files <span style={{ color: "#64748b", fontWeight: 400, fontSize: 12 }}>15 total</span></span>
          <span style={{ transform: filesOpen ? "rotate(0deg)" : "rotate(-90deg)", transition: "0.2s", color: "#64748b" }}>⌄</span>
        </button>

        {filesOpen && (
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {sharedFiles.map((file, i) => (
              <div key={i} className="file-item" style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "8px 10px", borderRadius: 10,
                background: "#1a2035", cursor: "pointer", transition: "all 0.2s",
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: `${file.color}22`, border: `1px solid ${file.color}44`,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
                }}>{file.icon}</div>
                <span style={{ fontSize: 13, fontWeight: 500, color: "#cbd5e1" }}>{file.name}</span>
                <div style={{ marginLeft: "auto", width: 22, height: 22, borderRadius: "50%", background: "#1e2640", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#64748b" }}>+</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}