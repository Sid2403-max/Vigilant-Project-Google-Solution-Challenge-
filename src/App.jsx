import { useState, useEffect, useRef } from "react";
import {
  Shield, AlertTriangle, Eye, FileVideo, BarChart2, Globe,
  Upload, CheckCircle, Clock, XCircle, ChevronRight, Bell,
  Search, Zap, Download, Play, Pause, Flag, Lock, Layers,
  Activity, TrendingUp, Filter, MoreVertical, ExternalLink,
  ChevronDown, AlertOctagon, Radio, Cpu, Database, ArrowUpRight
} from "lucide-react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  bg:        "#040C1A",
  panel:     "#080F1F",
  card:      "#0C1526",
  border:    "#162040",
  borderHi:  "#1E3060",
  cyan:      "#00D4FF",
  cyanDim:   "#005F75",
  red:       "#FF2D55",
  redDim:    "#4A0018",
  amber:     "#FFB800",
  green:     "#00E87A",
  slate:     "#4A6080",
  text:      "#C8D8F0",
  textDim:   "#5A7090",
};

// ─── MOCK DATA ─────────────────────────────────────────────────────────────────
const MOCK_VIOLATIONS = [
  { id: 1, clip: "Highlight Reel — Final Quarter", platform: "YouTube", thumbnail: "🏀", confidence: 97, status: "Verified Violation", time: "2m ago", views: "142K", url: "#" },
  { id: 2, clip: "Championship Ceremony — Full", platform: "TikTok",   thumbnail: "🏆", confidence: 91, status: "High Priority",      time: "8m ago", views: "89K",  url: "#" },
  { id: 3, clip: "Press Conference — Post-Match", platform: "Twitter",  thumbnail: "🎙️", confidence: 76, status: "Fair Use Review",    time: "14m ago",views: "21K",  url: "#" },
  { id: 4, clip: "Player Entrance Walkout",       platform: "Instagram",thumbnail: "⚡", confidence: 88, status: "High Priority",      time: "22m ago",views: "54K",  url: "#" },
  { id: 5, clip: "Half-Time Show Broadcast",      platform: "Facebook", thumbnail: "🎵", confidence: 62, status: "Fair Use Review",    time: "1h ago", views: "9K",   url: "#" },
  { id: 6, clip: "Goal Replay — Overtime",        platform: "Reddit",   thumbnail: "⚽", confidence: 99, status: "Verified Violation", time: "1h ago", views: "201K", url: "#" },
];

const MOCK_ASSETS = [
  { id: 1, name: "championship_final_4k.mp4",    size: "4.2 GB", status: "Complete",   fingerprint: "FP-0xA3F91C", uploaded: "Apr 10, 2026", violations: 3 },
  { id: 2, name: "highlight_reel_q4.mp4",         size: "890 MB", status: "Complete",   fingerprint: "FP-0xB7D402", uploaded: "Apr 10, 2026", violations: 2 },
  { id: 3, name: "press_conference_04112026.mp4", size: "234 MB", status: "Processing", fingerprint: "FP-PENDING",  uploaded: "Apr 11, 2026", violations: 0 },
  { id: 4, name: "player_walkout_compilation.mp4",size: "1.1 GB", status: "Processing", fingerprint: "FP-PENDING",  uploaded: "Apr 12, 2026", violations: 0 },
  { id: 5, name: "halftime_show_broadcast.mp4",   size: "2.8 GB", status: "Complete",   fingerprint: "FP-0xC2E815", uploaded: "Apr 9, 2026",  violations: 1 },
];

const HEATMAP_NODES = [
  { x: 18, y: 35, size: 28, label: "US" },
  { x: 48, y: 28, size: 18, label: "EU" },
  { x: 72, y: 42, size: 14, label: "APAC" },
  { x: 32, y: 55, size: 10, label: "LATAM" },
  { x: 83, y: 30, size: 8,  label: "IN" },
  { x: 55, y: 60, size: 6,  label: "AF" },
];

// ─── UTILS ────────────────────────────────────────────────────────────────────
const statusConfig = {
  "Verified Violation": { color: C.red,   bg: C.redDim,  icon: <AlertOctagon size={11}/> },
  "High Priority":      { color: C.amber, bg: "#3A2800", icon: <AlertTriangle size={11}/> },
  "Fair Use Review":    { color: C.cyan,  bg: "#001A25", icon: <Eye size={11}/> },
  "Complete":           { color: C.green, bg: "#001A10", icon: <CheckCircle size={11}/> },
  "Processing":         { color: C.amber, bg: "#3A2800", icon: <Clock size={11}/> },
};

const pulse = `
  @keyframes pulse-ring { 0%{transform:scale(1);opacity:.8} 70%{transform:scale(2.2);opacity:0} 100%{transform:scale(2.2);opacity:0} }
  @keyframes scan { 0%{transform:translateY(-100%)} 100%{transform:translateY(100%)} }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.3} }
  @keyframes fadeSlide { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
  @keyframes shimmer { from{background-position:-200% center} to{background-position:200% center} }
`;

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function StatusBadge({ status }) {
  const cfg = statusConfig[status] || { color: C.slate, bg: "#111", icon: null };
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "3px 9px", borderRadius: 4,
      background: cfg.bg, color: cfg.color,
      fontSize: 11, fontFamily: "'IBM Plex Mono', monospace",
      fontWeight: 600, border: `1px solid ${cfg.color}33`,
      letterSpacing: "0.03em",
    }}>
      {cfg.icon} {status}
    </span>
  );
}

function StatCard({ icon, label, value, delta, accent, sub }) {
  return (
    <div style={{
      background: C.card, border: `1px solid ${C.border}`,
      borderRadius: 10, padding: "22px 24px",
      position: "relative", overflow: "hidden",
      animation: "fadeSlide .4s ease both",
    }}>
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
      }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <p style={{ color: C.textDim, fontSize: 11, fontFamily: "'IBM Plex Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>{label}</p>
          <p style={{ color: "#fff", fontSize: 32, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1 }}>{value}</p>
          {sub && <p style={{ color: C.textDim, fontSize: 11, marginTop: 6 }}>{sub}</p>}
        </div>
        <div style={{ background: `${accent}18`, borderRadius: 8, padding: 10, color: accent }}>
          {icon}
        </div>
      </div>
      {delta && (
        <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 4, color: delta > 0 ? C.red : C.green, fontSize: 12 }}>
          <ArrowUpRight size={13} />
          <span style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{Math.abs(delta)}% from yesterday</span>
        </div>
      )}
    </div>
  );
}

function Sidebar({ active, setActive }) {
  const navItems = [
    { id: "dashboard",   icon: <BarChart2 size={18}/>,  label: "Overview" },
    { id: "vault",       icon: <Database size={18}/>,   label: "Asset Vault" },
    { id: "sentinel",    icon: <Radio size={18}/>,      label: "Sentinel Feed", badge: 6 },
    { id: "resolution",  icon: <Layers size={18}/>,     label: "Resolution Center" },
  ];

  return (
    <aside style={{
      width: 220, minHeight: "100vh", background: C.panel,
      borderRight: `1px solid ${C.border}`,
      display: "flex", flexDirection: "column",
      position: "fixed", top: 0, left: 0, zIndex: 50,
    }}>
      {/* Logo */}
      <div style={{ padding: "28px 24px 24px", borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ position: "relative" }}>
            <Shield size={26} color={C.cyan} />
            <span style={{
              position: "absolute", top: -3, right: -3,
              width: 8, height: 8, borderRadius: "50%",
              background: C.green,
              boxShadow: `0 0 6px ${C.green}`,
              animation: "blink 2s ease infinite",
            }} />
          </div>
          <div>
            <p style={{ color: "#fff", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: "-0.02em" }}>VIGILANT</p>
            <p style={{ color: C.cyanDim, fontSize: 9, fontFamily: "'IBM Plex Mono', monospace", letterSpacing: "0.15em" }}>ASSET SHIELD v2.4</p>
          </div>
        </div>
      </div>

      {/* System Status */}
      <div style={{ margin: "16px 14px 0", background: "#051020", border: `1px solid ${C.green}22`, borderRadius: 6, padding: "8px 12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.green, boxShadow: `0 0 6px ${C.green}`, animation: "blink 2s infinite" }} />
          <span style={{ fontSize: 10, color: C.green, fontFamily: "'IBM Plex Mono', monospace" }}>SENTINEL ACTIVE</span>
        </div>
        <p style={{ fontSize: 9, color: C.textDim, fontFamily: "'IBM Plex Mono', monospace", marginTop: 2 }}>Gemini 3 Flash — Online</p>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "20px 10px" }}>
        {navItems.map(item => {
          const isActive = active === item.id;
          return (
            <button key={item.id} onClick={() => setActive(item.id)} style={{
              display: "flex", alignItems: "center", gap: 12,
              width: "100%", padding: "11px 14px", borderRadius: 7,
              background: isActive ? `${C.cyan}12` : "transparent",
              border: isActive ? `1px solid ${C.cyan}30` : "1px solid transparent",
              color: isActive ? C.cyan : C.slate,
              cursor: "pointer", textAlign: "left", marginBottom: 2,
              transition: "all .2s", fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 13, fontWeight: isActive ? 600 : 400,
              position: "relative",
            }}>
              {isActive && <span style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", width: 3, height: 20, background: C.cyan, borderRadius: "0 2px 2px 0" }} />}
              {item.icon}
              {item.label}
              {item.badge && (
                <span style={{ marginLeft: "auto", background: C.red, color: "#fff", fontSize: 9, fontFamily: "'IBM Plex Mono', monospace", padding: "2px 6px", borderRadius: 20, fontWeight: 700 }}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: "16px 14px", borderTop: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: "50%", background: `linear-gradient(135deg, ${C.cyan}, #0070FF)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Shield size={14} color="#fff" />
          </div>
          <div>
            <p style={{ color: C.text, fontSize: 12, fontFamily: "'Space Grotesk', sans-serif" }}>Admin User</p>
            <p style={{ color: C.textDim, fontSize: 10, fontFamily: "'IBM Plex Mono', monospace" }}>Google Solution 2026</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function TopBar({ title, sub }) {
  const [time, setTime] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t); }, []);

  return (
    <header style={{
      background: `${C.panel}EE`, backdropFilter: "blur(12px)",
      borderBottom: `1px solid ${C.border}`,
      padding: "0 32px", height: 64,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      position: "sticky", top: 0, zIndex: 40,
    }}>
      <div>
        <h1 style={{ color: "#fff", fontFamily: "'Space Grotesk', sans-serif", fontSize: 18, fontWeight: 700 }}>{title}</h1>
        <p style={{ color: C.textDim, fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}>{sub}</p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <span style={{ color: C.textDim, fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}>{time.toUTCString().slice(0, 25)} UTC</span>
        <div style={{ position: "relative", cursor: "pointer" }}>
          <Bell size={18} color={C.slate} />
          <span style={{ position: "absolute", top: -3, right: -3, width: 8, height: 8, borderRadius: "50%", background: C.red, border: `2px solid ${C.panel}` }} />
        </div>
        <div style={{ padding: "6px 14px", background: `${C.cyan}15`, border: `1px solid ${C.cyan}40`, borderRadius: 6, display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
          <Cpu size={14} color={C.cyan} />
          <span style={{ color: C.cyan, fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}>AI ENGINE</span>
        </div>
      </div>
    </header>
  );
}

// ─── PAGE: DASHBOARD ──────────────────────────────────────────────────────────
function DashboardPage() {
  return (
    <div style={{ padding: "32px", animation: "fadeSlide .3s ease" }}>
      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        <StatCard icon={<Shield size={22}/>}       label="Assets Protected"    value="247"   accent={C.cyan}  delta={null} sub="12 pending fingerprint" />
        <StatCard icon={<AlertOctagon size={22}/>} label="Active Violations"   value="18"    accent={C.red}   delta={23}   sub="6 takedowns pending" />
        <StatCard icon={<Eye size={22}/>}           label="Suspect Clips Found" value="1,042" accent={C.amber} delta={8}    sub="Last 30 days" />
        <StatCard icon={<TrendingUp size={22}/>}    label="Takedowns Issued"    value="894"   accent={C.green} delta={-5}   sub="96% success rate" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 20 }}>
        {/* Heatmap */}
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: 24, position: "relative", overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
            <div>
              <h3 style={{ color: "#fff", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 15 }}>Geographic Threat Heatmap</h3>
              <p style={{ color: C.textDim, fontSize: 11, fontFamily: "'IBM Plex Mono', monospace", marginTop: 2 }}>Unauthorized access origin points — live</p>
            </div>
            <Globe size={18} color={C.cyan} />
          </div>

          {/* World map placeholder with SVG */}
          <div style={{ position: "relative", height: 260, background: "#020810", borderRadius: 8, border: `1px solid ${C.border}`, overflow: "hidden" }}>
            {/* Grid lines */}
            <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.15 }}>
              {[...Array(9)].map((_, i) => (
                <line key={`h${i}`} x1="0" y1={`${(i+1)*10}%`} x2="100%" y2={`${(i+1)*10}%`} stroke={C.cyan} strokeWidth="0.5"/>
              ))}
              {[...Array(15)].map((_, i) => (
                <line key={`v${i}`} x1={`${(i+1)*6.66}%`} y1="0" x2={`${(i+1)*6.66}%`} y2="100%" stroke={C.cyan} strokeWidth="0.5"/>
              ))}
            </svg>
            {/* Scan line */}
            <div style={{ position: "absolute", inset: 0, overflow: "hidden", opacity: 0.3 }}>
              <div style={{ position: "absolute", width: "100%", height: 2, background: `linear-gradient(90deg, transparent, ${C.cyan}, transparent)`, animation: "scan 3s linear infinite" }} />
            </div>
            {/* Hotspots */}
            {HEATMAP_NODES.map((n, i) => (
              <div key={i} style={{ position: "absolute", left: `${n.x}%`, top: `${n.y}%`, transform: "translate(-50%,-50%)" }}>
                <div style={{
                  position: "absolute", inset: -n.size/2, borderRadius: "50%",
                  background: `radial-gradient(circle, ${C.red}55 0%, transparent 70%)`,
                  animation: `pulse-ring ${1.5 + i*0.3}s ease-out infinite`,
                }} />
                <div style={{ width: n.size/3, height: n.size/3, borderRadius: "50%", background: C.red, boxShadow: `0 0 ${n.size/2}px ${C.red}`, position: "relative" }} />
                <span style={{ position: "absolute", top: "120%", left: "50%", transform: "translateX(-50%)", color: C.textDim, fontSize: 9, fontFamily: "'IBM Plex Mono', monospace", whiteSpace: "nowrap" }}>{n.label}</span>
              </div>
            ))}
            <div style={{ position: "absolute", bottom: 10, right: 12, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: C.red }} />
              <span style={{ color: C.textDim, fontSize: 10, fontFamily: "'IBM Plex Mono', monospace" }}>Violation Origin</span>
            </div>
          </div>
          {/* — BACKEND HOOK — */}
          {/* Replace static HEATMAP_NODES with: GET /api/v1/violations/geo-distribution */}
        </div>

        {/* Recent Activity Feed */}
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <h3 style={{ color: "#fff", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 15 }}>Activity Log</h3>
            <Activity size={16} color={C.cyan} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 260, overflowY: "auto" }}>
            {[
              { icon: <AlertOctagon size={13}/>, color: C.red,   text: "Takedown issued — YouTube #VT-1042", time: "2m" },
              { icon: <Eye size={13}/>,           color: C.amber, text: "New match detected — TikTok clip", time: "8m" },
              { icon: <CheckCircle size={13}/>,   color: C.green, text: "Fingerprint complete — championship.mp4", time: "15m" },
              { icon: <Zap size={13}/>,           color: C.cyan,  text: "AI scan complete — 1,042 clips analyzed", time: "1h" },
              { icon: <AlertTriangle size={13}/>, color: C.amber, text: "High priority match — Instagram reel", time: "1h" },
              { icon: <Lock size={13}/>,          color: C.green, text: "Asset registered — halftime_show.mp4", time: "2h" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "8px 0", borderBottom: `1px solid ${C.border}` }}>
                <span style={{ color: item.color, marginTop: 1, flexShrink: 0 }}>{item.icon}</span>
                <span style={{ color: C.text, fontSize: 12, flex: 1, fontFamily: "'Space Grotesk', sans-serif" }}>{item.text}</span>
                <span style={{ color: C.textDim, fontSize: 10, fontFamily: "'IBM Plex Mono', monospace", flexShrink: 0 }}>{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE: ASSET VAULT ────────────────────────────────────────────────────────
function AssetVaultPage() {
  const [assets, setAssets] = useState(MOCK_ASSETS);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef();

  // — BACKEND HOOK — Replace with: POST /api/v1/assets/upload (multipart/form-data)
  const handleUpload = (files) => {
    const newAssets = Array.from(files).map((f, i) => ({
      id: assets.length + i + 1,
      name: f.name,
      size: (f.size / (1024 * 1024)).toFixed(1) + " MB",
      status: "Processing",
      fingerprint: "FP-PENDING",
      uploaded: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      violations: 0,
    }));
    setAssets(prev => [...newAssets, ...prev]);
    // Simulate processing → complete after delay
    newAssets.forEach((a) => {
      setTimeout(() => {
        setAssets(prev => prev.map(x => x.id === a.id ? { ...x, status: "Complete", fingerprint: `FP-0x${Math.random().toString(16).slice(2,8).toUpperCase()}` } : x));
      }, 4000 + Math.random() * 3000);
    });
  };

  return (
    <div style={{ padding: 32, animation: "fadeSlide .3s ease" }}>
      {/* Upload Zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); handleUpload(e.dataTransfer.files); }}
        onClick={() => fileRef.current.click()}
        style={{
          border: `2px dashed ${dragging ? C.cyan : C.borderHi}`,
          borderRadius: 12, padding: "40px 24px", textAlign: "center",
          cursor: "pointer", marginBottom: 28,
          background: dragging ? `${C.cyan}08` : `${C.card}`,
          transition: "all .2s",
        }}
      >
        <input ref={fileRef} type="file" multiple accept="video/*" style={{ display: "none" }} onChange={e => handleUpload(e.target.files)} />
        <Upload size={32} color={dragging ? C.cyan : C.slate} style={{ margin: "0 auto 12px" }} />
        <p style={{ color: dragging ? C.cyan : "#fff", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 16 }}>Drop video assets here</p>
        <p style={{ color: C.textDim, fontSize: 12, marginTop: 6, fontFamily: "'IBM Plex Mono', monospace" }}>MP4, MOV, AVI — AI fingerprinting begins automatically</p>
      </div>

      {/* Table */}
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, overflow: "hidden" }}>
        <div style={{ padding: "16px 24px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ color: "#fff", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 15 }}>Protected Assets — {assets.length} Files</h3>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#060e1c", border: `1px solid ${C.border}`, borderRadius: 6, padding: "6px 12px" }}>
              <Search size={13} color={C.slate} />
              <input placeholder="Search assets…" style={{ background: "transparent", border: "none", outline: "none", color: C.text, fontSize: 12, fontFamily: "'IBM Plex Mono', monospace", width: 140 }} />
            </div>
          </div>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#060e1c" }}>
              {["File Name", "Size", "Fingerprint ID", "Status", "Violations", "Uploaded"].map(h => (
                <th key={h} style={{ padding: "10px 20px", textAlign: "left", color: C.textDim, fontSize: 10, fontFamily: "'IBM Plex Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase", borderBottom: `1px solid ${C.border}`, fontWeight: 400 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {assets.map((a, i) => (
              <tr key={a.id} style={{ borderBottom: `1px solid ${C.border}`, transition: "background .15s" }}
                onMouseEnter={e => e.currentTarget.style.background = "#0a1628"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <td style={{ padding: "14px 20px", display: "flex", alignItems: "center", gap: 10 }}>
                  <FileVideo size={16} color={C.cyan} style={{ flexShrink: 0 }} />
                  <span style={{ color: C.text, fontSize: 13, fontFamily: "'IBM Plex Mono', monospace" }}>{a.name}</span>
                </td>
                <td style={{ padding: "14px 20px", color: C.textDim, fontSize: 12, fontFamily: "'IBM Plex Mono', monospace" }}>{a.size}</td>
                <td style={{ padding: "14px 20px" }}>
                  <span style={{ color: a.status === "Complete" ? C.cyan : C.amber, fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}>{a.fingerprint}</span>
                </td>
                <td style={{ padding: "14px 20px" }}><StatusBadge status={a.status} /></td>
                <td style={{ padding: "14px 20px" }}>
                  <span style={{ color: a.violations > 0 ? C.red : C.textDim, fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, fontWeight: a.violations > 0 ? 700 : 400 }}>{a.violations > 0 ? `⚠ ${a.violations}` : "—"}</span>
                </td>
                <td style={{ padding: "14px 20px", color: C.textDim, fontSize: 12, fontFamily: "'IBM Plex Mono', monospace" }}>{a.uploaded}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── PAGE: SENTINEL FEED ──────────────────────────────────────────────────────
function SentinelFeedPage({ setActivePage, setSelectedViolation }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Verified Violation", "High Priority", "Fair Use Review"];
  const filtered = filter === "All" ? MOCK_VIOLATIONS : MOCK_VIOLATIONS.filter(v => v.status === filter);

  const handleInvestigate = async (violation) => {
  setSelectedViolation(violation);
  setActivePage("resolution");

  // This is the URL from your screenshot!
  try {
    const response = await fetch("http://127.0.0.1:8000/api/v1/analyze", {
      method: "POST",
      body: JSON.stringify({ 
        clip_name: violation.clip,
        master_name: "Official Championship Master" 
      }),
      headers: { "Content-Type": "application/json" }
    });
    
    const result = await response.json();
    console.log("Gemini Analysis:", result.data);
  } catch (err) {
    console.error("Check if main.py is still running!");
  }
};

  return (
    <div style={{ padding: 32, animation: "fadeSlide .3s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: C.red, boxShadow: `0 0 8px ${C.red}`, animation: "blink 1.5s infinite" }} />
          <span style={{ color: C.red, fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: "0.1em" }}>LIVE MONITORING</span>
        </div>
        <div style={{ flex: 1, height: 1, background: C.border }} />
        <span style={{ color: C.textDim, fontFamily: "'IBM Plex Mono', monospace", fontSize: 11 }}>Auto-refresh: 30s</span>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: "6px 14px", borderRadius: 6, fontSize: 11, cursor: "pointer",
            fontFamily: "'IBM Plex Mono', monospace",
            background: filter === f ? C.cyan : "transparent",
            color: filter === f ? "#000" : C.slate,
            border: `1px solid ${filter === f ? C.cyan : C.border}`,
            fontWeight: filter === f ? 700 : 400, transition: "all .2s",
          }}>{f}</button>
        ))}
      </div>

      {/* Violation Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {filtered.map((v, i) => (
          <div key={v.id} style={{
            background: C.card, border: `1px solid ${v.status === "Verified Violation" ? `${C.red}40` : C.border}`,
            borderRadius: 10, padding: "16px 20px",
            display: "flex", alignItems: "center", gap: 18,
            animation: `fadeSlide .3s ease ${i * 0.05}s both`,
            boxShadow: v.status === "Verified Violation" ? `0 0 20px ${C.red}10` : "none",
          }}>
            {/* Thumbnail */}
            <div style={{ width: 80, height: 50, borderRadius: 6, background: "#020810", border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>
              {v.thumbnail}
            </div>
            {/* Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ color: "#fff", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 14, marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{v.clip}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ color: C.textDim, fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}>{v.platform}</span>
                <span style={{ color: C.textDim, fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}>•</span>
                <span style={{ color: C.textDim, fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}>{v.views} views</span>
                <span style={{ color: C.textDim, fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}>•</span>
                <span style={{ color: C.textDim, fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}>{v.time}</span>
              </div>
            </div>
            {/* Confidence */}
            <div style={{ textAlign: "center", flexShrink: 0 }}>
              <p style={{ color: C.textDim, fontSize: 9, fontFamily: "'IBM Plex Mono', monospace", letterSpacing: "0.1em", marginBottom: 4 }}>MATCH</p>
              <p style={{ color: v.confidence >= 90 ? C.red : v.confidence >= 75 ? C.amber : C.green, fontSize: 22, fontFamily: "'IBM Plex Mono', monospace", fontWeight: 700, lineHeight: 1 }}>{v.confidence}%</p>
              {/* Bar */}
              <div style={{ width: 60, height: 3, background: C.border, borderRadius: 2, marginTop: 5, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${v.confidence}%`, borderRadius: 2, background: v.confidence >= 90 ? C.red : v.confidence >= 75 ? C.amber : C.green }} />
              </div>
            </div>
            {/* Status */}
            <div style={{ flexShrink: 0 }}><StatusBadge status={v.status} /></div>
            {/* Actions */}
            <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
              <button onClick={() => handleInvestigate(v)} style={{
                padding: "7px 14px", background: `${C.cyan}18`, border: `1px solid ${C.cyan}40`,
                borderRadius: 6, color: C.cyan, fontSize: 11, cursor: "pointer",
                fontFamily: "'IBM Plex Mono', monospace", display: "flex", alignItems: "center", gap: 5,
              }}>
                <Eye size={12}/> Investigate
              </button>
              <button style={{
                padding: "7px 14px", background: `${C.red}18`, border: `1px solid ${C.red}40`,
                borderRadius: 6, color: C.red, fontSize: 11, cursor: "pointer",
                fontFamily: "'IBM Plex Mono', monospace", display: "flex", alignItems: "center", gap: 5,
              }}>
                <Flag size={12}/> Takedown
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* — BACKEND HOOK — Replace MOCK_VIOLATIONS with: GET /api/v1/sentinel/matches?limit=50&status=all */}
    </div>
  );
}

// ─── PAGE: RESOLUTION CENTER ──────────────────────────────────────────────────
function ResolutionPage({ violation }) {
  const [issued, setIssued] = useState(false);
  const [masterPlaying, setMasterPlaying] = useState(false);
  const [suspectPlaying, setSuspectPlaying] = useState(false);

  // — BACKEND HOOK — POST /api/v1/violations/{id}/takedown
  const issueTakedown = () => {
    setIssued(true);
    // await fetch(`/api/v1/violations/${violation.id}/takedown`, { method: "POST" })
  };

  const VideoPlayer = ({ title, label, emoji, playing, setPlaying, color }) => (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ color: C.textDim, fontSize: 10, fontFamily: "'IBM Plex Mono', monospace", letterSpacing: "0.1em" }}>{label}</span>
        <span style={{ color: color, fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}>● {color === C.cyan ? "MASTER" : "SUSPECT"}</span>
      </div>
      <div style={{ background: "#010813", borderRadius: 10, border: `1px solid ${color}40`, aspectRatio: "16/9", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />
        <span style={{ fontSize: 56 }}>{emoji}</span>
        <p style={{ color: C.textDim, fontSize: 12, fontFamily: "'IBM Plex Mono', monospace", marginTop: 12, textAlign: "center", padding: "0 20px" }}>{title}</p>
        {/* Scanlines overlay */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,.15) 3px, rgba(0,0,0,.15) 4px)", pointerEvents: "none" }} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10, padding: "8px 12px", background: "#010813", borderRadius: 6, border: `1px solid ${C.border}` }}>
        <button onClick={() => setPlaying(!playing)} style={{ background: "none", border: "none", cursor: "pointer", color: color, padding: 0, display: "flex" }}>
          {playing ? <Pause size={18}/> : <Play size={18}/>}
        </button>
        <div style={{ flex: 1, height: 3, background: C.border, borderRadius: 2, position: "relative" }}>
          <div style={{ width: "35%", height: "100%", background: color, borderRadius: 2 }} />
          <div style={{ position: "absolute", top: "50%", left: "35%", transform: "translate(-50%,-50%)", width: 10, height: 10, borderRadius: "50%", background: color, border: `2px solid ${C.card}` }} />
        </div>
        <span style={{ color: C.textDim, fontSize: 10, fontFamily: "'IBM Plex Mono', monospace" }}>0:23 / 1:04</span>
      </div>
    </div>
  );

  return (
    <div style={{ padding: 32, animation: "fadeSlide .3s ease" }}>
      {violation && (
        <div style={{ background: `${C.amber}12`, border: `1px solid ${C.amber}40`, borderRadius: 8, padding: "10px 16px", marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
          <AlertTriangle size={14} color={C.amber} />
          <span style={{ color: C.amber, fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }}>Investigating: <strong>{violation.clip}</strong> — {violation.platform} — {violation.confidence}% match confidence</span>
        </div>
      )}

      {/* Side-by-side players */}
      <div style={{ display: "flex", gap: 20, marginBottom: 24 }}>
        <VideoPlayer title="championship_final_4k.mp4 — Official Master" label="ORIGINAL ASSET" emoji="🏀" playing={masterPlaying} setPlaying={setMasterPlaying} color={C.cyan} />
        <div style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{ width: 1, height: 60, background: C.border }} />
            <div style={{ padding: "6px 10px", background: C.redDim, border: `1px solid ${C.red}40`, borderRadius: 6 }}>
              <span style={{ color: C.red, fontSize: 10, fontFamily: "'IBM Plex Mono', monospace" }}>VS</span>
            </div>
            <div style={{ width: 1, height: 60, background: C.border }} />
          </div>
        </div>
        <VideoPlayer title={violation ? `${violation.clip} — ${violation.platform}` : "Suspect Clip — YouTube"} label="SUSPECT CLIP" emoji="⚠️" playing={suspectPlaying} setPlaying={setSuspectPlaying} color={C.red} />
      </div>

      {/* AI Summary */}
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: 24, marginBottom: 20, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${C.cyan}, #0050FF)` }} />
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <Cpu size={16} color={C.cyan} />
          <h3 style={{ color: "#fff", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 15 }}>Gemini AI — Violation Analysis</h3>
          <span style={{ marginLeft: "auto", padding: "2px 8px", background: `${C.cyan}18`, border: `1px solid ${C.cyan}40`, borderRadius: 4, color: C.cyan, fontSize: 10, fontFamily: "'IBM Plex Mono', monospace" }}>AI GENERATED</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 16 }}>
          {[
            { label: "Visual Similarity", value: `${violation?.confidence || 97}%`, color: C.red },
            { label: "Audio Fingerprint", value: "99.1%", color: C.red },
            { label: "Temporal Offset", value: "0.3s", color: C.amber },
          ].map(m => (
            <div key={m.label} style={{ background: "#060e1c", borderRadius: 8, padding: "14px 16px", textAlign: "center" }}>
              <p style={{ color: C.textDim, fontSize: 10, fontFamily: "'IBM Plex Mono', monospace", letterSpacing: "0.1em", marginBottom: 6 }}>{m.label}</p>
              <p style={{ color: m.color, fontSize: 26, fontFamily: "'IBM Plex Mono', monospace", fontWeight: 700 }}>{m.value}</p>
            </div>
          ))}
        </div>

        <div style={{ background: "#060e1c", borderRadius: 8, padding: 16, borderLeft: `3px solid ${C.cyan}` }}>
          <p style={{ color: C.text, fontSize: 13, fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1.6 }}>
            Analysis confirms this is an <strong style={{ color: C.red }}>unauthorized reproduction</strong> of protected content. The suspect clip contains frames 0:14–1:04 of the official master asset, re-encoded at 720p without authorization. Audio waveform matching yields a 99.1% correlation. No fair-use indicators present (commentary, transformation, or criticism absent). Recommend immediate DMCA takedown action.
          </p>
          {/* — BACKEND HOOK — Replace with: POST /api/v1/ai/analyze { "asset_id": X, "violation_id": Y } → Gemini 3 Flash response */}
        </div>
      </div>

      {/* Action Bar */}
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <button onClick={issueTakedown} disabled={issued} style={{
          padding: "12px 28px", borderRadius: 8, cursor: issued ? "not-allowed" : "pointer",
          background: issued ? C.green : `linear-gradient(135deg, ${C.red}, #AA0030)`,
          border: "none", color: "#fff", fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700, fontSize: 14, display: "flex", alignItems: "center", gap: 8,
          opacity: issued ? 0.8 : 1, transition: "all .2s",
          boxShadow: issued ? "none" : `0 4px 20px ${C.red}40`,
        }}>
          {issued ? <><CheckCircle size={16}/> Takedown Issued</> : <><Flag size={16}/> Issue DMCA Takedown Notice</>}
        </button>
        <button style={{ padding: "12px 20px", borderRadius: 8, cursor: "pointer", background: "transparent", border: `1px solid ${C.border}`, color: C.text, fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
          <Download size={14}/> Export Report
        </button>
        <button style={{ padding: "12px 20px", borderRadius: 8, cursor: "pointer", background: "transparent", border: `1px solid ${C.border}`, color: C.text, fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
          <ExternalLink size={14}/> View on Platform
        </button>
        {issued && <span style={{ color: C.green, fontSize: 12, fontFamily: "'IBM Plex Mono', monospace", marginLeft: 8 }}>✓ Notice sent — awaiting platform confirmation</span>}
      </div>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
const PAGE_META = {
  dashboard:  { title: "Command Overview",       sub: "System health and global threat summary" },
  vault:      { title: "Asset Vault",             sub: "Registered media assets & fingerprint registry" },
  sentinel:   { title: "Sentinel Feed",           sub: "Real-time AI-powered web monitoring" },
  resolution: { title: "Resolution Center",       sub: "Side-by-side comparison & enforcement tools" },
};

export default function VigilantApp() {
  const [activePage, setActivePage] = useState("dashboard");
  const [selectedViolation, setSelectedViolation] = useState(null);

  const meta = PAGE_META[activePage];

  return (
    <>
      <style>{`
        ${pulse}
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: ${C.bg}; }
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=IBM+Plex+Mono:wght@400;600;700&display=swap');
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: ${C.panel}; }
        ::-webkit-scrollbar-thumb { background: ${C.borderHi}; border-radius: 2px; }
      `}</style>

      <div style={{ display: "flex", minHeight: "100vh", background: C.bg, fontFamily: "'Space Grotesk', sans-serif" }}>
        <Sidebar active={activePage} setActive={setActivePage} />

        <main style={{ marginLeft: 220, flex: 1, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
          <TopBar title={meta.title} sub={meta.sub} />
          <div style={{ flex: 1 }}>
            {activePage === "dashboard"  && <DashboardPage />}
            {activePage === "vault"      && <AssetVaultPage />}
            {activePage === "sentinel"   && <SentinelFeedPage setActivePage={setActivePage} setSelectedViolation={setSelectedViolation} />}
            {activePage === "resolution" && <ResolutionPage violation={selectedViolation} />}
          </div>
        </main>
      </div>
    </>
  );
}
