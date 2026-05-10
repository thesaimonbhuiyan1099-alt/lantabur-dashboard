import { useState, useEffect } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area
} from "recharts";

const companies = [
  { id: "all", name: "🏢 All Companies (Group View)", color: "#C9A84C" },
  { id: "taqwa", name: "Taqwa Fabrics Ltd.", color: "#4C9AC9", sector: "Textile" },
  { id: "textile", name: "Lantabur Textile Ltd.", color: "#4CC9A8", sector: "Textile" },
  { id: "apparels", name: "Lantabur Apparels Ltd.", color: "#C94C7A", sector: "Garments" },
  { id: "libas", name: "Libas Knitwear Ltd.", color: "#9A4CC9", sector: "Knitwear" },
  { id: "apparel_sol", name: "Apparel Solution", color: "#C97A4C", sector: "Service" },
  { id: "yamin", name: "Yamin Accessories Ltd.", color: "#4CC97A", sector: "Accessories" },
  { id: "homes", name: "Lantabur Homes Ltd.", color: "#C9C94C", sector: "Real Estate" },
  { id: "halal", name: "Halal Daily Fresh Ltd.", color: "#4C7AC9", sector: "Food" },
  { id: "tours", name: "Lantabur Tours & Travels", color: "#C94CC9", sector: "Travel" },
];

const companyData = {
  all: {
    revenue: 3720, expenses: 2890, profit: 830, target: 4000,
    alerts: [
      { type: "red", text: "Lantabur Homes-এ রডের বর্তমান কেনা দাম বাজারের গড় দামের চেয়ে ৫% বেশি — পরিমাণ: ৳১২ লক্ষ অতিরিক্ত ব্যয়।" },
      { type: "yellow", text: "Lantabur Tours-এ আগামী সপ্তাহের ১০টি টিকিট বুকিং পেন্ডিং, ক্যান্সেল হওয়ার ঝুঁকি আছে।" },
      { type: "green", text: "Lantabur Apparels এই মাসে US export target-এর ৯৩% অর্জন করেছে — শিপমেন্ট ট্র্যাকে আছে।" },
    ],
    monthly: [
      { month: "ডিসে", sales: 280, budget: 300 },
      { month: "জানু", sales: 310, budget: 320 },
      { month: "ফেব্রু", sales: 295, budget: 310 },
      { month: "মার্চ", sales: 340, budget: 350 },
      { month: "এপ্রিল", sales: 325, budget: 360 },
      { month: "মে", sales: 290, budget: 340 },
    ],
    inventory: 72,
  },
  taqwa: {
    revenue: 680, expenses: 510, profit: 170, target: 750,
    alerts: [
      { type: "yellow", text: "Cotton yarn স্টক ১৫ দিনের নিচে নেমেছে। নতুন PO দেওয়া জরুরি।" },
      { type: "green", text: "Dyeing department এই সপ্তাহে ১০২% efficiency-তে চলছে।" },
    ],
    monthly: [
      { month: "ডিসে", sales: 55, budget: 60 },
      { month: "জানু", sales: 62, budget: 65 },
      { month: "ফেব্রু", sales: 58, budget: 63 },
      { month: "মার্চ", sales: 70, budget: 72 },
      { month: "এপ্রিল", sales: 65, budget: 70 },
      { month: "মে", sales: 60, budget: 68 },
    ],
    inventory: 38,
  },
  apparels: {
    revenue: 920, expenses: 710, profit: 210, target: 1000,
    alerts: [
      { type: "green", text: "US buyer H&M-এর ৫০,০০০ pcs T-shirt order শিপমেন্ট on-track।" },
      { type: "yellow", text: "Buyer Zara-র নতুন sample approval pending — ৩ দিন delay হয়েছে।" },
      { type: "red", text: "Line 7-এ মেশিন breakdown — প্রতিদিন ৩০০ pcs উৎপাদন ক্ষতি হচ্ছে।" },
    ],
    monthly: [
      { month: "ডিসে", sales: 140, budget: 160 },
      { month: "জানু", sales: 155, budget: 165 },
      { month: "ফেব্রু", sales: 148, budget: 158 },
      { month: "মার্চ", sales: 170, budget: 180 },
      { month: "এপ্রিল", sales: 162, budget: 175 },
      { month: "মে", sales: 145, budget: 170 },
    ],
    inventory: 85,
  },
  halal: {
    revenue: 145, expenses: 130, profit: 15, target: 180,
    alerts: [
      { type: "red", text: "Cold storage unit 3-এ temperature ২° বেশি — পণ্য নষ্ট হওয়ার ঝুঁকি।" },
      { type: "yellow", text: "মাছের সাপ্লায়ার এই সপ্তাহে দেরি করছেন — ৩টি রেস্তোরাঁ ক্লায়েন্ট affected।" },
    ],
    monthly: [
      { month: "ডিসে", sales: 22, budget: 28 },
      { month: "জানু", sales: 25, budget: 30 },
      { month: "ফেব্রু", sales: 20, budget: 28 },
      { month: "মার্চ", sales: 28, budget: 32 },
      { month: "এপ্রিল", sales: 24, budget: 30 },
      { month: "মে", sales: 26, budget: 32 },
    ],
    inventory: 45,
  },
  tours: {
    revenue: 89, expenses: 72, profit: 17, target: 120,
    alerts: [
      { type: "yellow", text: "আগামী সপ্তাহের ১০টি টিকিট বুকিং কনফার্ম হয়নি — ক্যান্সেল হতে পারে।" },
      { type: "green", text: "Cox's Bazar প্যাকেজ এই মাসে ৩৫টি বুক হয়েছে — সর্বোচ্চ রেকর্ড।" },
    ],
    monthly: [
      { month: "ডিসে", sales: 12, budget: 18 },
      { month: "জানু", sales: 15, budget: 20 },
      { month: "ফেব্রু", sales: 10, budget: 18 },
      { month: "মার্চ", sales: 18, budget: 22 },
      { month: "এপ্রিল", sales: 16, budget: 20 },
      { month: "মে", sales: 18, budget: 22 },
    ],
    inventory: 60,
  },
  homes: {
    revenue: 420, expenses: 380, profit: 40, target: 500,
    alerts: [
      { type: "red", text: "রডের বর্তমান কেনা দাম বাজারের গড়ের চেয়ে ৫% বেশি — ৳১২ লক্ষ অতিরিক্ত।" },
      { type: "yellow", text: "গুলশান প্রজেক্টের ৩য় তলার কাজ ১ সপ্তাহ পিছিয়ে গেছে।" },
    ],
    monthly: [
      { month: "ডিসে", sales: 60, budget: 75 },
      { month: "জানু", sales: 72, budget: 80 },
      { month: "ফেব্রু", sales: 65, budget: 78 },
      { month: "মার্চ", sales: 80, budget: 88 },
      { month: "এপ্রিল", sales: 74, budget: 85 },
      { month: "মে", sales: 69, budget: 82 },
    ],
    inventory: 55,
  },
};

// Fill missing companies with generated data
["textile", "libas", "apparel_sol", "yamin"].forEach((id, i) => {
  if (!companyData[id]) {
    const base = 100 + i * 80;
    companyData[id] = {
      revenue: base + 50, expenses: base - 20, profit: 70 + i * 10, target: base + 100,
      alerts: [
        { type: "green", text: "এই মাসের টার্গেটের ৮৫% অর্জিত হয়েছে।" },
        { type: "yellow", text: "নতুন buyer inquiry pending — followup দরকার।" },
      ],
      monthly: ["ডিসে","জানু","ফেব্রু","মার্চ","এপ্রিল","মে"].map((month, j) => ({
        month, sales: base * 0.12 + j * 5, budget: base * 0.14 + j * 4
      })),
      inventory: 50 + i * 10,
    };
  }
});

const alertColors = {
  red: { bg: "rgba(220,50,50,0.12)", border: "#DC3232", icon: "🔴", label: "Critical" },
  yellow: { bg: "rgba(220,180,50,0.12)", border: "#DCB432", icon: "🟡", label: "Warning" },
  green: { bg: "rgba(50,180,100,0.12)", border: "#32B464", icon: "🟢", label: "Good" },
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "#1A1F2E", border: "1px solid #C9A84C40", borderRadius: 8, padding: "10px 14px" }}>
        <p style={{ color: "#C9A84C", fontWeight: 700, margin: "0 0 6px" }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color, margin: "2px 0", fontSize: 13 }}>
            {p.name}: ৳{Number(p.value).toFixed(0)}M
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function LantaburDashboard() {
  const [selected, setSelected] = useState("all");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiInsight, setAiInsight] = useState("");
  const [time, setTime] = useState(new Date());

  const company = companies.find(c => c.id === selected);
  const data = companyData[selected] || companyData["all"];

  useEffect(() => {
    setAnimKey(k => k + 1);
  }, [selected]);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const profitPct = Math.round((data.profit / data.revenue) * 100);
  const targetPct = Math.min(100, Math.round((data.revenue / data.target) * 100));

  const fetchAIInsight = async () => {
    setAiLoading(true);
    setAiInsight("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `তুমি Lantabur Group-এর AI Business Analyst। "${company.name}" কোম্পানির জন্য নিচের data দেখে ৩টি actionable business insight দাও বাংলায়। সংক্ষিপ্ত এবং practical হও।
Revenue: ৳${data.revenue}M, Expenses: ৳${data.expenses}M, Profit: ৳${data.profit}M, Target: ৳${data.target}M, Inventory Health: ${data.inventory}%
শুধু ৩টি numbered point দাও, কোনো intro/outro না।`
          }]
        })
      });
      const json = await res.json();
      setAiInsight(json.content?.[0]?.text || "বিশ্লেষণ পাওয়া যায়নি।");
    } catch {
      setAiInsight("AI সংযোগে সমস্যা হয়েছে। পুনরায় চেষ্টা করুন।");
    }
    setAiLoading(false);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0D1117",
      fontFamily: "'Georgia', serif",
      color: "#E8E0D0",
      display: "flex",
    }}>
      {/* Sidebar */}
      <div style={{
        width: sidebarOpen ? 260 : 0,
        minWidth: sidebarOpen ? 260 : 0,
        background: "linear-gradient(180deg, #111827 0%, #0D1117 100%)",
        borderRight: "1px solid #C9A84C22",
        transition: "all 0.3s ease",
        overflow: "hidden",
        position: "fixed",
        top: 0, left: 0, height: "100vh",
        zIndex: 100,
        display: "flex",
        flexDirection: "column",
      }}>
        <div style={{ padding: "24px 20px 16px", borderBottom: "1px solid #C9A84C22" }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: "#C9A84C", marginBottom: 6 }}>LANTABUR GROUP</div>
          <div style={{ fontSize: 13, color: "#8892A4" }}>Business Units</div>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "12px 0" }}>
          {companies.map(c => (
            <button key={c.id} onClick={() => { setSelected(c.id); setSidebarOpen(false); }}
              style={{
                width: "100%", textAlign: "left", padding: "12px 20px",
                background: selected === c.id ? `${c.color}18` : "transparent",
                borderLeft: selected === c.id ? `3px solid ${c.color}` : "3px solid transparent",
                border: "none", borderRight: "none",
                color: selected === c.id ? c.color : "#8892A4",
                cursor: "pointer", fontSize: 13, transition: "all 0.2s",
                display: "flex", flexDirection: "column", gap: 2,
              }}>
              <span style={{ fontWeight: selected === c.id ? 700 : 400 }}>{c.name.replace(/🏢 /, "")}</span>
              {c.sector && <span style={{ fontSize: 10, color: "#4A5568", letterSpacing: 1 }}>{c.sector}</span>}
            </button>
          ))}
        </div>
        <div style={{ padding: 16, borderTop: "1px solid #C9A84C22", fontSize: 10, color: "#4A5568", letterSpacing: 1 }}>
          AI POWERED ANALYTICS
        </div>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 99
        }} />
      )}

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        {/* Header */}
        <header style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "16px 20px", borderBottom: "1px solid #C9A84C22",
          background: "rgba(13,17,23,0.95)", backdropFilter: "blur(10px)",
          position: "sticky", top: 0, zIndex: 50,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{
              background: "#C9A84C15", border: "1px solid #C9A84C40",
              color: "#C9A84C", borderRadius: 8, padding: "8px 10px",
              cursor: "pointer", fontSize: 16,
            }}>☰</button>
            <div>
              <div style={{ fontSize: 11, letterSpacing: 3, color: "#C9A84C" }}>LANTABUR GROUP</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#E8E0D0" }}>Executive Dashboard</div>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: "#4A5568" }}>
              {time.toLocaleDateString("bn-BD", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </div>
            <div style={{
              display: "inline-block", padding: "3px 10px", borderRadius: 20,
              background: "#32B46420", border: "1px solid #32B46440",
              color: "#32B464", fontSize: 11, marginTop: 2,
            }}>● Live</div>
          </div>
        </header>

        <div style={{ flex: 1, padding: "20px 16px", maxWidth: 900, margin: "0 auto", width: "100%" }}>

          {/* Company Selector (mobile-friendly pills) */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 11, letterSpacing: 2, color: "#4A5568", marginBottom: 10 }}>SELECTED UNIT</div>
            <select
              value={selected}
              onChange={e => setSelected(e.target.value)}
              style={{
                width: "100%", padding: "12px 16px",
                background: "#111827", border: `1px solid ${company.color}60`,
                color: company.color, borderRadius: 10, fontSize: 14,
                fontFamily: "Georgia, serif", cursor: "pointer", outline: "none",
              }}>
              {companies.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Metric Cards */}
          <div key={`cards-${animKey}`} style={{
            display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12, marginBottom: 20
          }}>
            {[
              { label: "মোট রাজস্ব", value: `৳${data.revenue}M`, sub: `লক্ষ্য: ৳${data.target}M`, color: "#C9A84C", icon: "💰" },
              { label: "মোট ব্যয়", value: `৳${data.expenses}M`, sub: `মুনাফা মার্জিন: ${profitPct}%`, color: "#4C9AC9", icon: "📊" },
              { label: "নিট মুনাফা", value: `৳${data.profit}M`, sub: profitPct > 15 ? "✓ স্বাস্থ্যকর মার্জিন" : "⚠ মার্জিন কম", color: data.profit > 0 ? "#32B464" : "#DC3232", icon: "📈" },
              { label: "লক্ষ্য অর্জন", value: `${targetPct}%`, sub: targetPct >= 90 ? "✓ ট্র্যাকে আছে" : "⚠ পিছিয়ে আছে", color: targetPct >= 90 ? "#32B464" : "#DCB432", icon: "🎯" },
            ].map((m, i) => (
              <div key={i} style={{
                background: "linear-gradient(135deg, #111827, #0D1117)",
                border: `1px solid ${m.color}30`,
                borderRadius: 12, padding: "16px",
                animation: "fadeIn 0.4s ease forwards",
                animationDelay: `${i * 0.08}s`, opacity: 0,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ fontSize: 11, letterSpacing: 1, color: "#4A5568" }}>{m.label.toUpperCase()}</div>
                  <span style={{ fontSize: 18 }}>{m.icon}</span>
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, color: m.color, margin: "8px 0 4px" }}>{m.value}</div>
                <div style={{ fontSize: 11, color: "#4A5568" }}>{m.sub}</div>
              </div>
            ))}
          </div>

          {/* Bar Chart */}
          <div style={{
            background: "#111827", border: "1px solid #C9A84C22",
            borderRadius: 14, padding: "20px 16px", marginBottom: 20,
          }}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 11, letterSpacing: 2, color: "#4A5568" }}>MONTHLY PERFORMANCE</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#E8E0D0" }}>বিক্রয় বনাম বাজেট (৳ মিলিয়ন)</div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={data.monthly} barCategoryGap="35%">
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2A3A" />
                <XAxis dataKey="month" tick={{ fill: "#4A5568", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#4A5568", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="budget" name="বাজেট" fill="#1E2A3A" radius={[4,4,0,0]} />
                <Bar dataKey="sales" name="বিক্রয়" fill={company.color} radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
            <div style={{ display: "flex", gap: 16, marginTop: 12, justifyContent: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#4A5568" }}>
                <div style={{ width: 12, height: 12, background: "#1E2A3A", borderRadius: 2 }} />বাজেট
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#4A5568" }}>
                <div style={{ width: 12, height: 12, background: company.color, borderRadius: 2 }} />বিক্রয়
              </div>
            </div>
          </div>

          {/* Inventory Meter */}
          <div style={{
            background: "#111827", border: "1px solid #C9A84C22",
            borderRadius: 14, padding: "20px 16px", marginBottom: 20,
          }}>
            <div style={{ fontSize: 11, letterSpacing: 2, color: "#4A5568", marginBottom: 4 }}>INVENTORY / STOCK HEALTH</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#E8E0D0", marginBottom: 14 }}>স্টক স্বাস্থ্য মিটার</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 11, color: "#DC3232", minWidth: 60 }}>Low Stock</span>
              <div style={{ flex: 1, height: 10, background: "#1E2A3A", borderRadius: 10, overflow: "hidden" }}>
                <div style={{
                  height: "100%", width: `${data.inventory}%`,
                  background: data.inventory < 40 ? "#DC3232" : data.inventory < 70 ? "#DCB432" : "#32B464",
                  borderRadius: 10, transition: "width 1s ease",
                }} />
              </div>
              <span style={{ fontSize: 11, color: "#32B464", minWidth: 70, textAlign: "right" }}>Overstock</span>
            </div>
            <div style={{ textAlign: "center", marginTop: 8, fontSize: 13, color: "#8892A4" }}>
              {data.inventory}% —{" "}
              <span style={{ color: data.inventory < 40 ? "#DC3232" : data.inventory < 70 ? "#DCB432" : "#32B464" }}>
                {data.inventory < 40 ? "⚠ Stock কম, অর্ডার দিন" : data.inventory < 70 ? "সতর্ক থাকুন" : "✓ স্বাভাবিক"}
              </span>
            </div>
          </div>

          {/* Alerts */}
          <div style={{
            background: "#111827", border: "1px solid #C9A84C22",
            borderRadius: 14, padding: "20px 16px", marginBottom: 20,
          }}>
            <div style={{ fontSize: 11, letterSpacing: 2, color: "#4A5568", marginBottom: 4 }}>BUSINESS ALERTS</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#E8E0D0", marginBottom: 14 }}>তাৎক্ষণিক মনোযোগ দরকার</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {data.alerts.map((a, i) => {
                const ac = alertColors[a.type];
                return (
                  <div key={i} style={{
                    background: ac.bg, border: `1px solid ${ac.border}40`,
                    borderRadius: 10, padding: "12px 14px",
                    display: "flex", gap: 10, alignItems: "flex-start",
                  }}>
                    <span style={{ fontSize: 14, marginTop: 1 }}>{ac.icon}</span>
                    <div>
                      <div style={{ fontSize: 10, color: ac.border, letterSpacing: 1, marginBottom: 3 }}>{ac.label.toUpperCase()}</div>
                      <div style={{ fontSize: 13, color: "#C8D0DC", lineHeight: 1.5 }}>{a.text}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Insight Section */}
          <div style={{
            background: "linear-gradient(135deg, #111827, #0D1117)",
            border: "1px solid #C9A84C40",
            borderRadius: 14, padding: "20px 16px", marginBottom: 32,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: 11, letterSpacing: 2, color: "#C9A84C" }}>AI POWERED</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#E8E0D0" }}>🤖 AI Business Analyst</div>
              </div>
              <button onClick={fetchAIInsight} disabled={aiLoading}
                style={{
                  background: aiLoading ? "#1E2A3A" : "#C9A84C",
                  color: aiLoading ? "#4A5568" : "#0D1117",
                  border: "none", borderRadius: 8, padding: "9px 16px",
                  fontSize: 12, fontWeight: 700, cursor: aiLoading ? "not-allowed" : "pointer",
                  letterSpacing: 1, transition: "all 0.2s",
                }}>
                {aiLoading ? "বিশ্লেষণ চলছে..." : "AI বিশ্লেষণ করো"}
              </button>
            </div>

            {!aiInsight && !aiLoading && (
              <div style={{
                textAlign: "center", padding: "24px",
                color: "#4A5568", fontSize: 13, lineHeight: 1.8,
              }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>✨</div>
                উপরের বাটনে চাপ দিলে AI এই কোম্পানির data বিশ্লেষণ করে<br />
                actionable business insights দেবে বাংলায়।
              </div>
            )}

            {aiLoading && (
              <div style={{ textAlign: "center", padding: "24px", color: "#C9A84C" }}>
                <div style={{ fontSize: 24, marginBottom: 8, animation: "spin 1s linear infinite", display: "inline-block" }}>⟳</div>
                <div style={{ fontSize: 13 }}>Claude AI বিশ্লেষণ করছে...</div>
              </div>
            )}

            {aiInsight && (
              <div style={{
                background: "#0D1117", borderRadius: 10, padding: "16px",
                border: "1px solid #C9A84C20",
                fontSize: 14, color: "#C8D0DC", lineHeight: 1.9,
                whiteSpace: "pre-wrap",
              }}>
                {aiInsight}
              </div>
            )}
          </div>

          {/* Footer */}
          <div style={{ textAlign: "center", color: "#1E2A3A", fontSize: 11, letterSpacing: 2, paddingBottom: 20 }}>
            LANTABUR GROUP — EXECUTIVE INTELLIGENCE PLATFORM
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0D1117; }
        ::-webkit-scrollbar-thumb { background: #C9A84C40; border-radius: 4px; }
        select option { background: #111827; color: #E8E0D0; }
      `}</style>
    </div>
  );
}
