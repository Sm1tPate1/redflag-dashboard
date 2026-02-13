import React, { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, CartesianGrid, Legend
} from "recharts";

/* ───────────────────── DATA ───────────────────── */

const RAW_DATA = [
  { date: "Jan 5", count: 8, safety: 3, quality: 5 },
  { date: "Jan 6", count: 1, safety: 0, quality: 1 },
  { date: "Jan 7", count: 5, safety: 2, quality: 3 },
  { date: "Jan 8", count: 3, safety: 2, quality: 1 },
  { date: "Jan 9", count: 4, safety: 3, quality: 1 },
  { date: "Jan 10", count: 3, safety: 1, quality: 2 },
  { date: "Jan 11", count: 6, safety: 3, quality: 3 },
  { date: "Jan 12", count: 5, safety: 3, quality: 2 },
  { date: "Jan 13", count: 2, safety: 1, quality: 1 },
  { date: "Jan 14", count: 5, safety: 2, quality: 3 },
  { date: "Jan 15", count: 1, safety: 1, quality: 0 },
  { date: "Jan 16", count: 3, safety: 2, quality: 1 },
  { date: "Jan 17", count: 4, safety: 2, quality: 2 },
  { date: "Jan 18", count: 4, safety: 2, quality: 2 },
  { date: "Jan 19", count: 2, safety: 1, quality: 1 },
  { date: "Jan 20", count: 1, safety: 0, quality: 1 },
  { date: "Jan 21", count: 1, safety: 1, quality: 0 },
  { date: "Jan 22", count: 4, safety: 2, quality: 2 },
  { date: "Jan 23", count: 9, safety: 5, quality: 4 },
  { date: "Jan 24", count: 2, safety: 1, quality: 1 },
  { date: "Jan 25", count: 4, safety: 2, quality: 2 },
  { date: "Jan 26", count: 2, safety: 1, quality: 1 },
  { date: "Jan 27", count: 4, safety: 2, quality: 2 },
  { date: "Jan 28", count: 7, safety: 4, quality: 3 },
  { date: "Jan 29", count: 1, safety: 0, quality: 1 },
];

const ZONE_DATA = [
  { zone: "ML12", count: 29, safety: 16, quality: 13, avgRisk: 17.8 },
  { zone: "ML6", count: 24, safety: 10, quality: 14, avgRisk: 14.2 },
  { zone: "ML7", count: 24, safety: 12, quality: 12, avgRisk: 16.5 },
  { zone: "ML9", count: 12, safety: 7, quality: 5, avgRisk: 15.9 },
];

const SUBCATEGORY_DATA = [
  { name: "Appearance", value: 36, color: "#f59e0b" },
  { name: "Packaging", value: 21, color: "#3b82f6" },
  { name: "Physical Contam.", value: 19, color: "#ef4444" },
  { name: "Biological Contam.", value: 4, color: "#8b5cf6" },
  { name: "Incorrect Material", value: 3, color: "#10b981" },
  { name: "Supply Quality", value: 3, color: "#ec4899" },
  { name: "Metrics", value: 2, color: "#6366f1" },
  { name: "Chemical / Pests", value: 2, color: "#14b8a6" },
];

const OBSERVATION_DATA = [
  { name: "Color", count: 17 },
  { name: "Date Code", count: 16 },
  { name: "Shape", count: 10 },
  { name: "Hard Plastic", count: 10 },
  { name: "Case Label", count: 5 },
  { name: "Soft Plastic", count: 4 },
  { name: "Texture", count: 3 },
  { name: "Condensation", count: 3 },
  { name: "Raw Material", count: 3 },
  { name: "Other", count: 19 },
];

const CONTAINMENT_DATA = [
  { name: "Dispose", value: 53, color: "#ef4444" },
  { name: "Inspect & Use", value: 30, color: "#f59e0b" },
  { name: "Hold", value: 5, color: "#3b82f6" },
];

const TOP_REPORTERS = [
  { name: "N. Kandhari", count: 20 },
  { name: "A. Ansari", count: 10 },
  { name: "P. Kaur", count: 9 },
  { name: "D. Babu", count: 6 },
  { name: "J. Kaur", count: 6 },
  { name: "S. Ocampo", count: 5 },
];

const SEVERITY_DATA = [
  { level: "1 - Minor", count: 2, fill: "#22c55e" },
  { level: "2 - Low", count: 2, fill: "#84cc16" },
  { level: "3 - Medium", count: 11, fill: "#f59e0b" },
  { level: "4 - High", count: 23, fill: "#f97316" },
  { level: "5 - Critical", count: 50, fill: "#ef4444" },
];

const ZONE_AREA_DATA = [
  { name: "Packaging", ML12: 19, ML7: 11, ML6: 10, ML9: 5 },
  { name: "Oven", ML12: 2, ML7: 2, ML6: 7, ML9: 5 },
  { name: "Mixing", ML12: 5, ML7: 1, ML6: 1, ML9: 1 },
  { name: "Depositing", ML12: 1, ML7: 2, ML6: 3, ML9: 1 },
  { name: "Cooler", ML12: 2, ML7: 1, ML6: 2, ML9: 0 },
  { name: "Depanning", ML12: 0, ML7: 6, ML6: 1, ML9: 0 },
];

/* ───────────────────── TOOLTIPS ───────────────────── */

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "rgba(15, 23, 42, 0.95)",
      border: "1px solid rgba(148, 163, 184, 0.2)",
      borderRadius: 8,
      padding: "10px 14px",
      fontSize: 12,
      fontFamily: "'DM Sans', sans-serif",
      color: "#e2e8f0",
      backdropFilter: "blur(8px)",
    }}>
      <p style={{ fontWeight: 600, marginBottom: 4, color: "#f8fafc" }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || p.fill, margin: "2px 0" }}>
          {p.name}: <strong>{p.value}</strong>
        </p>
      ))}
    </div>
  );
};

const PieTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div style={{
      background: "rgba(15, 23, 42, 0.95)",
      border: "1px solid rgba(148, 163, 184, 0.2)",
      borderRadius: 8,
      padding: "10px 14px",
      fontSize: 12,
      fontFamily: "'DM Sans', sans-serif",
      color: "#e2e8f0",
    }}>
      <p style={{ fontWeight: 600, color: d.payload.color || "#f8fafc" }}>
        {d.name}: {d.value}
      </p>
    </div>
  );
};

/* ───────────────────── CARD ───────────────────── */

function Card({ title, children }) {
  return (
    <div style={{
      background: "rgba(30, 41, 59, 0.4)",
      border: "1px solid rgba(148, 163, 184, 0.08)",
      borderRadius: 12,
      padding: "18px 20px",
      overflow: "hidden",
    }}>
      <p style={{
        fontSize: 11,
        fontWeight: 600,
        color: "#94a3b8",
        textTransform: "uppercase",
        letterSpacing: "0.06em",
        margin: "0 0 14px",
      }}>{title}</p>
      {children}
    </div>
  );
}

/* ───────────────────── DASHBOARD ───────────────────── */

export default function RedFlagDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const kpis = useMemo(() => ({
    total: 91,
    active: 3,
    closed: 88,
    avgRisk: 16.3,
    safetyFlags: 46,
    qualityFlags: 44,
    disposals: 53,
    peakDay: "Jan 23 (9)",
  }), []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(145deg, #0c1222 0%, #111a2e 40%, #0f172a 100%)",
      color: "#e2e8f0",
      fontFamily: "'DM Sans', sans-serif",
      padding: 0,
      overflow: "auto",
    }}>
      {/* ── HEADER ── */}
      <div style={{
        padding: "28px 32px 20px",
        borderBottom: "1px solid rgba(148, 163, 184, 0.08)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 16,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{
            width: 42, height: 42, borderRadius: 10,
            background: "linear-gradient(135deg, #ef4444, #f97316)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 20, fontWeight: 700, color: "#fff",
            boxShadow: "0 4px 20px rgba(239, 68, 68, 0.3)",
          }}>⚑</div>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0, letterSpacing: "-0.02em", color: "#f8fafc" }}>
              Red Flag Field Inspection
            </h1>
            <p style={{ fontSize: 12, color: "#64748b", margin: 0, fontFamily: "'Space Mono', monospace" }}>
              FGF FOODS — LOCKE PLANT — JAN 2026
            </p>
          </div>
        </div>

        <div style={{ display: "flex", gap: 2, background: "rgba(30, 41, 59, 0.6)", borderRadius: 8, padding: 3 }}>
          {["overview", "zones", "risk"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "7px 18px",
                borderRadius: 6,
                border: "none",
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 600,
                fontFamily: "'DM Sans', sans-serif",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                transition: "all 0.2s",
                background: activeTab === tab ? "rgba(239, 68, 68, 0.15)" : "transparent",
                color: activeTab === tab ? "#f87171" : "#64748b",
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "24px 32px 40px", maxWidth: 1280, margin: "0 auto" }}>

        {/* ── KPI CARDS ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: 12,
          marginBottom: 28,
        }}>
          {[
            { label: "Total Flags", value: kpis.total, accent: "#f8fafc", icon: "📋" },
            { label: "Active", value: kpis.active, accent: "#ef4444", icon: "🔴" },
            { label: "Closed", value: kpis.closed, accent: "#22c55e", icon: "✓" },
            { label: "Avg Risk Score", value: kpis.avgRisk, accent: "#f59e0b", icon: "⚡" },
            { label: "Safety Flags", value: kpis.safetyFlags, accent: "#ef4444", icon: "🛡" },
            { label: "Quality Flags", value: kpis.qualityFlags, accent: "#3b82f6", icon: "✦" },
            { label: "Disposals", value: kpis.disposals, accent: "#f97316", icon: "🗑" },
            { label: "Peak Day", value: kpis.peakDay, accent: "#8b5cf6", icon: "📈", small: true },
          ].map((kpi, i) => (
            <div key={i} style={{
              background: "rgba(30, 41, 59, 0.4)",
              border: "1px solid rgba(148, 163, 184, 0.08)",
              borderRadius: 10,
              padding: "16px 18px",
              position: "relative",
              overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", top: -8, right: -4, fontSize: 40, opacity: 0.06,
              }}>{kpi.icon}</div>
              <p style={{
                fontSize: 10, color: "#64748b", textTransform: "uppercase",
                letterSpacing: "0.08em", margin: "0 0 6px", fontWeight: 600,
              }}>{kpi.label}</p>
              <p style={{
                fontSize: kpi.small ? 16 : 26,
                fontWeight: 700,
                color: kpi.accent,
                margin: 0,
                fontFamily: kpi.small ? "'DM Sans', sans-serif" : "'Space Mono', monospace",
              }}>{kpi.value}</p>
            </div>
          ))}
        </div>

        {/* ════════════════════ OVERVIEW TAB ════════════════════ */}
        {activeTab === "overview" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Row 1 */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20 }}>
              <Card title="Daily Red Flags — January 2026">
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={RAW_DATA} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                    <defs>
                      <linearGradient id="gSafety" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gQuality" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.06)" />
                    <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#64748b" }} tickLine={false} axisLine={false} interval={2} />
                    <YAxis tick={{ fontSize: 10, fill: "#64748b" }} tickLine={false} axisLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 11, color: "#94a3b8" }} />
                    <Area type="monotone" dataKey="safety" name="Safety" stroke="#ef4444" fill="url(#gSafety)" strokeWidth={2} dot={false} />
                    <Area type="monotone" dataKey="quality" name="Quality" stroke="#3b82f6" fill="url(#gQuality)" strokeWidth={2} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </Card>

              <Card title="Sub-Category Breakdown">
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie data={SUBCATEGORY_DATA} cx="50%" cy="50%" innerRadius={52} outerRadius={85} paddingAngle={2} dataKey="value" stroke="none">
                      {SUBCATEGORY_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}
                    </Pie>
                    <Tooltip content={<PieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px", justifyContent: "center", marginTop: -4 }}>
                  {SUBCATEGORY_DATA.map((d, i) => (
                    <span key={i} style={{ fontSize: 10, color: "#94a3b8", display: "flex", alignItems: "center", gap: 4 }}>
                      <span style={{ width: 7, height: 7, borderRadius: 2, background: d.color, display: "inline-block" }} />
                      {d.name}
                    </span>
                  ))}
                </div>
              </Card>
            </div>

            {/* Row 2 */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 280px 280px", gap: 20 }}>
              <Card title="Top Observations">
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={OBSERVATION_DATA} layout="vertical" margin={{ top: 4, right: 20, left: 4, bottom: 4 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.06)" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 10, fill: "#64748b" }} tickLine={false} axisLine={false} />
                    <YAxis dataKey="name" type="category" tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} width={80} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="count" name="Count" radius={[0, 4, 4, 0]} fill="#f59e0b" barSize={14} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <Card title="Containment Actions">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={CONTAINMENT_DATA} cx="50%" cy="50%" innerRadius={42} outerRadius={70} paddingAngle={3} dataKey="value" stroke="none">
                      {CONTAINMENT_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}
                    </Pie>
                    <Tooltip content={<PieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "0 8px" }}>
                  {CONTAINMENT_DATA.map((d, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 11, color: "#94a3b8", display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ width: 8, height: 8, borderRadius: 2, background: d.color }} />
                        {d.name}
                      </span>
                      <span style={{ fontSize: 13, fontWeight: 700, color: d.color, fontFamily: "'Space Mono', monospace" }}>{d.value}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card title="Top Reporters">
                <div style={{ display: "flex", flexDirection: "column", gap: 8, padding: "8px 0" }}>
                  {TOP_REPORTERS.map((r, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: 7,
                        background: `hsl(${i * 50 + 200}, 50%, ${i === 0 ? 45 : 30}%)`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 700, color: "#e2e8f0", flexShrink: 0,
                      }}>
                        {r.name.split(" ").map(w => w[0]).join("")}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                          <span style={{ fontSize: 11, color: "#cbd5e1", fontWeight: 500 }}>{r.name}</span>
                          <span style={{ fontSize: 11, fontWeight: 700, color: "#f59e0b", fontFamily: "'Space Mono', monospace" }}>{r.count}</span>
                        </div>
                        <div style={{ height: 4, background: "rgba(148,163,184,0.1)", borderRadius: 2, overflow: "hidden" }}>
                          <div style={{
                            height: "100%",
                            width: `${(r.count / 20) * 100}%`,
                            background: "linear-gradient(90deg, #f59e0b, #f97316)",
                            borderRadius: 2,
                          }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* ════════════════════ ZONES TAB ════════════════════ */}
        {activeTab === "zones" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
              {ZONE_DATA.map((z, i) => (
                <div key={i} style={{
                  background: "rgba(30, 41, 59, 0.4)",
                  border: "1px solid rgba(148, 163, 184, 0.08)",
                  borderRadius: 12,
                  padding: 20,
                  position: "relative",
                  overflow: "hidden",
                }}>
                  <div style={{
                    position: "absolute", top: 0, left: 0, right: 0, height: 3,
                    background: `linear-gradient(90deg, ${z.count > 25 ? '#ef4444' : z.count > 20 ? '#f59e0b' : '#3b82f6'}, transparent)`,
                  }} />
                  <p style={{ fontSize: 22, fontWeight: 700, color: "#f8fafc", margin: "0 0 2px", fontFamily: "'Space Mono', monospace" }}>{z.zone}</p>
                  <p style={{ fontSize: 36, fontWeight: 700, color: z.count > 25 ? "#ef4444" : "#f59e0b", margin: "4px 0 12px", fontFamily: "'Space Mono', monospace" }}>{z.count}</p>
                  <div style={{ display: "flex", gap: 16 }}>
                    {[
                      { label: "Safety", val: z.safety, color: "#ef4444" },
                      { label: "Quality", val: z.quality, color: "#3b82f6" },
                      { label: "Avg Risk", val: z.avgRisk, color: "#f59e0b" },
                    ].map((m, j) => (
                      <div key={j}>
                        <p style={{ fontSize: 9, color: "#64748b", margin: 0, textTransform: "uppercase", letterSpacing: "0.1em" }}>{m.label}</p>
                        <p style={{ fontSize: 16, fontWeight: 700, color: m.color, margin: 0 }}>{m.val}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <Card title="Production Zone × Area Heatmap">
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={ZONE_AREA_DATA} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.06)" />
                    <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#64748b" }} tickLine={false} axisLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "#64748b" }} tickLine={false} axisLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 11, color: "#94a3b8" }} />
                    <Bar dataKey="ML12" name="ML12" stackId="a" fill="#ef4444" />
                    <Bar dataKey="ML7" name="ML7" stackId="a" fill="#f59e0b" />
                    <Bar dataKey="ML6" name="ML6" stackId="a" fill="#3b82f6" />
                    <Bar dataKey="ML9" name="ML9" stackId="a" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <Card title="Zone Comparison — Flags by Type">
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={ZONE_DATA} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.06)" />
                    <XAxis dataKey="zone" tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "#64748b" }} tickLine={false} axisLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 11, color: "#94a3b8" }} />
                    <Bar dataKey="safety" name="Safety" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={28} />
                    <Bar dataKey="quality" name="Quality" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={28} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </div>
          </div>
        )}

        {/* ════════════════════ RISK TAB ════════════════════ */}
        {activeTab === "risk" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <Card title="Severity Distribution">
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={SEVERITY_DATA} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.06)" />
                    <XAxis dataKey="level" tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "#64748b" }} tickLine={false} axisLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="count" name="Flags" radius={[6, 6, 0, 0]} barSize={40}>
                      {SEVERITY_DATA.map((d, i) => <Cell key={i} fill={d.fill} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <Card title="Risk Score — Key Statistics">
                <div style={{ padding: "20px 12px", display: "flex", flexDirection: "column", gap: 20 }}>
                  {[
                    { label: "Average Risk Score", value: "16.3", sub: "/ 48 max", color: "#f59e0b" },
                    { label: "Median Risk Score", value: "16.0", sub: "50th percentile", color: "#3b82f6" },
                    { label: "Max Risk Score", value: "48", sub: "Critical threshold", color: "#ef4444" },
                    { label: "% at Severity 5", value: "57%", sub: "50 of 88 rated", color: "#ef4444" },
                  ].map((s, i) => (
                    <div key={i} style={{
                      display: "flex", justifyContent: "space-between", alignItems: "baseline",
                      borderBottom: "1px solid rgba(148,163,184,0.06)", paddingBottom: 12,
                    }}>
                      <div>
                        <p style={{ fontSize: 13, color: "#cbd5e1", fontWeight: 500, margin: 0 }}>{s.label}</p>
                        <p style={{ fontSize: 10, color: "#475569", margin: "2px 0 0" }}>{s.sub}</p>
                      </div>
                      <span style={{ fontSize: 28, fontWeight: 700, color: s.color, fontFamily: "'Space Mono', monospace" }}>{s.value}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Risk Matrix */}
            <Card title="Risk Matrix — Severity × Likelihood">
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 4, fontSize: 12 }}>
                  <thead>
                    <tr>
                      <th style={{ padding: "8px 12px", color: "#64748b", fontWeight: 600, textAlign: "left" }}>Severity ↓ / Likelihood →</th>
                      {[1, 2, 3, 4].map(l => (
                        <th key={l} style={{ padding: "8px 16px", color: "#94a3b8", fontWeight: 600, textAlign: "center" }}>{l}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { sev: 5, counts: [27, 18, 4, 1] },
                      { sev: 4, counts: [8, 12, 3, 0] },
                      { sev: 3, counts: [4, 5, 2, 0] },
                      { sev: 2, counts: [1, 1, 0, 0] },
                      { sev: 1, counts: [2, 0, 0, 0] },
                    ].map((row, ri) => (
                      <tr key={ri}>
                        <td style={{ padding: "8px 12px", color: "#cbd5e1", fontWeight: 600 }}>Severity {row.sev}</td>
                        {row.counts.map((c, ci) => {
                          const intensity = c / 27;
                          const bg = c === 0
                            ? "rgba(30,41,59,0.3)"
                            : `rgba(239, 68, 68, ${0.1 + intensity * 0.6})`;
                          return (
                            <td key={ci} style={{
                              padding: "12px 16px",
                              textAlign: "center",
                              background: bg,
                              borderRadius: 6,
                              fontWeight: 700,
                              color: c > 10 ? "#fecaca" : c > 0 ? "#f8fafc" : "#475569",
                              fontFamily: "'Space Mono', monospace",
                              fontSize: 14,
                            }}>{c || "—"}</td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {/* ── FOOTER ── */}
        <div style={{
          marginTop: 32,
          paddingTop: 16,
          borderTop: "1px solid rgba(148, 163, 184, 0.06)",
          textAlign: "center",
        }}>
          <p style={{ fontSize: 10, color: "#475569", fontFamily: "'Space Mono', monospace" }}>
            DATA SOURCE: FIELD INSPECTION APP — 91 RED FLAGS — JAN 5–29, 2026 — LOCKE PLANT
          </p>
        </div>
      </div>
    </div>
  );
}
