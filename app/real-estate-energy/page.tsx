"use client";

import { useState } from "react";

type ConnectionId = "c1" | "c2" | "c3" | "c4" | "c5" | "c6";

interface ConnectionData {
  tag: string;
  title: string;
  from: string;
  to: string;
  happening: string;
  unexpected: string;
  chips: string[];
  strategy: string;
  bars: { label: string; width: string; color: string; value: string }[];
}

const connections: Record<ConnectionId, ConnectionData> = {
  c1: {
    tag: "Connection 01 / 06",
    title: "Power Is the New Location",
    from: "AI Data Center RE Boom",
    to: "Grid as Site Selector",
    happening:
      "Access to reliable, affordable power has overtaken connectivity as the #1 factor in data center site selection. Bloom Energy\u2019s 2025 survey confirmed this shift. With 48 GW of US data center capacity under construction, landlords and developers in power-rich regions are gaining a structural advantage over gateway markets.",
    unexpected:
      "Traditionally, data centers chased fiber hubs and tax incentives. Now they\u2019re chasing substations. This is reshaping industrial real estate geography in ways that bypass traditional gateway markets entirely \u2014 rural areas near power generation are suddenly prime RE targets.",
    chips: [
      "43% corporate power procurement",
      "100 GW planned US capacity",
      "PJM wholesale prices +45% YoY",
    ],
    strategy:
      "Map your commercial portfolio and development pipeline against grid capacity, not just demographics. Partner with utilities early. Regions able to offer fast, clean grid connections in 2026 will command a 3\u20135 year first-mover window in data center leasing before bottlenecks ease.",
    bars: [
      { label: "Opportunity Level", width: "88%", color: "var(--gold)", value: "88%" },
      { label: "Speed of Change", width: "92%", color: "var(--amber)", value: "92%" },
    ],
  },
  c2: {
    tag: "Connection 02 / 06",
    title: "The Climate\u2013Insurance\u2013Migration Doom Loop",
    from: "Sun Belt Price Collapse",
    to: "Climate Volatility Spiral",
    happening:
      "Florida and Colorado escrow costs jumped 55\u201357% in 2025, driven by climate-linked insurance premiums. Cotality data shows that where property taxes and insurance rise fastest, mortgage delinquencies spike. This is triggering out-migration from Sun Belt markets \u2014 the same markets that were the biggest real estate boom stories of 2021\u20132023.",
    unexpected:
      "The energy-to-insurance connection is indirect but powerful: rising extreme weather events (driven by energy consumption patterns globally) are making certain property markets literally uninsurable \u2014 not in 20 years, but now. The feedback loop accelerates as insurers withdraw and property values crater.",
    chips: [
      "+55% FL insurance escrow",
      "+8% national premium forecast",
      "In-migration to FL/TX stalled",
    ],
    strategy:
      "Stress-test your Sun Belt portfolio for insurance cost trajectory, not just cap rates. Physical climate risk underwriting should be built into acquisition models. The Midwest and Northeast \u2014 historically less exciting \u2014 may offer the most durable returns as climate-resilience becomes a pricing premium.",
    bars: [
      { label: "Risk Level", width: "82%", color: "var(--amber)", value: "High" },
      { label: "Time Horizon", width: "55%", color: "var(--teal)", value: "3\u20135 yr" },
    ],
  },
  c3: {
    tag: "Connection 03 / 06",
    title: "Build-to-Rent Becomes an Energy Asset",
    from: "Institutional BTR Surge",
    to: "Distributed Energy Buildout",
    happening:
      "Institutional investors now account for roughly one-third of all single-family home purchases. Unlike individual homeowners, these players are designing communities at scale \u2014 and they\u2019re integrating solar + battery storage from the ground up, creating private micro-grids that reduce operating costs and command rental premiums.",
    unexpected:
      "Residential real estate has never historically been an energy infrastructure play. The shift is creating a new asset class: BTR communities that generate, store, and even sell energy back to the grid. As electricity prices rise 32% over the past decade, energy cost control becomes a genuine competitive moat in rental housing.",
    chips: [
      "\u2153 of SF purchases = institutional",
      "54 GW new US capacity (2025)",
      "Solar lead time: 14\u201324 months",
    ],
    strategy:
      "If you\u2019re developing or operating rental communities, model energy infrastructure as a capital expenditure that generates direct return \u2014 not just a sustainability checkbox. Partnerships with community solar and battery developers could meaningfully compress operating costs while differentiating the product.",
    bars: [
      { label: "Opportunity Level", width: "75%", color: "var(--gold)", value: "75%" },
    ],
  },
  c4: {
    tag: "Connection 04 / 06",
    title: "The Copper Deficit Is a Construction Crisis",
    from: "Stalled Affordability",
    to: "Copper Supply Deficit",
    happening:
      "The copper market swings into a 1-million-metric-ton supply deficit in 2026. Copper is essential for EV charging infrastructure, building electrification, grid wiring, and new construction. As data center demand and EV rollout collide with slow mine permitting, construction cost inflation will compound the housing affordability crisis that is already 35% below pre-COVID index levels.",
    unexpected:
      "The housing affordability story is usually told through mortgage rates and home prices. But a commodity-level supply crunch in copper \u2014 driven by the energy transition and AI buildout \u2014 will add a structural cost floor to new construction that rate cuts alone cannot overcome.",
    chips: [
      "\u22121M MT deficit in 2026",
      "35% below affordability index",
      "6%+ mortgage rates persist",
    ],
    strategy:
      "Lock in material procurement contracts early for 2026\u20132027 development pipelines. Explore modular construction methods that reduce copper intensity. For affordable housing developers, the copper squeeze is a genuine existential variable \u2014 escalation clauses and supply chain hedging should be standard in all new contracts.",
    bars: [
      { label: "Risk Level", width: "78%", color: "var(--amber)", value: "High" },
    ],
  },
  c5: {
    tag: "Connection 05 / 06",
    title: "LNG Boom Creates a Gulf Coast RE Surge",
    from: "CRE Revival",
    to: "LNG Export Expansion",
    happening:
      "The Golden Pass LNG project in Texas and the broader LNG export push are creating industrial real estate demand along the Gulf Coast that is largely invisible to residential market watchers. Pro-development policy and reopened LNG permitting under the current administration are catalyzing worker housing, logistics infrastructure, and industrial park development in previously overlooked coastal Texas and Louisiana markets.",
    unexpected:
      "Commodity infrastructure plays typically don\u2019t move residential and mixed-use real estate \u2014 but mega-projects on this scale generate 10,000+ worker-years and permanently alter the demographics of surrounding communities. Houston already ranks in the top 5 on PwC\u2019s Emerging Trends report for 2026.",
    chips: [
      "Golden Pass: 5.2M tons/yr",
      "8M tons new LNG capacity 2026",
      "Energy M&A up 27% in 2025",
    ],
    strategy:
      "Identify workforce housing and light industrial opportunities within 25\u201350 miles of major LNG and pipeline construction zones along the Gulf Coast. These markets are underfollowed by institutional capital and offer early-entry pricing with a multi-year demand tailwind from infrastructure buildout.",
    bars: [
      { label: "Opportunity Level", width: "70%", color: "var(--gold)", value: "70%" },
    ],
  },
  c6: {
    tag: "Connection 06 / 06",
    title: "The Rate Trap Is an Energy Demand Dispersal",
    from: "Stalled Affordability",
    to: "Grid Stress in Commuter Markets",
    happening:
      "With mortgage rates stuck above 6%, buyers are locked out of urban cores and moving to lower-cost exurban and rural markets. These areas often have older, less resilient grid infrastructure. As EV adoption grows simultaneously, electricity demand is spiking in markets least prepared to handle it \u2014 creating both energy reliability risk and investment opportunity.",
    unexpected:
      "High mortgage rates are conventionally a real estate story. But they\u2019re quietly reshaping energy infrastructure demand in secondary markets. Builders offering rate buydowns (now standard at 4\u20135%) are concentrating new supply in exurban areas that are simultaneously experiencing EV grid strain and renewable energy development \u2014 creating complex, overlapping pressures on local utilities.",
    chips: [
      "Mortgage apps up 31% YoY",
      "Electricity prices +32% (10 yr)",
      "377 GW interconnection backlog",
    ],
    strategy:
      "For developers building in secondary and tertiary markets: treat grid capacity as a due-diligence item equivalent to zoning. Partner with local utilities during entitlement, not after. Communities that can offer EV-ready infrastructure with distributed energy will command a premium as the rate trap sends buyers further from city centers through 2027.",
    bars: [
      { label: "Strategic Complexity", width: "84%", color: "var(--teal)", value: "High" },
    ],
  },
};

const reNodes = [
  { id: "re1", name: "AI Data Center Site Selection Boom", stat: "43% of all corporate power procurement" },
  { id: "re2", name: "Sun Belt Insurance & Price Collapse", stat: "+55% escrow costs in FL & CO" },
  { id: "re3", name: "Institutional Build-to-Rent Surge", stat: "\u2153 of all single-family purchases" },
  { id: "re4", name: "Commercial Real Estate Revival", stat: "+15\u201320% CRE sales volume forecast" },
  { id: "re5", name: "Stalled Housing Affordability", stat: "35% below pre-COVID affordability" },
];

const enNodes = [
  { id: "en1", name: "Power Access: The New Grid Bottleneck", stat: "100 GW of US data center capacity planned" },
  { id: "en2", name: "Climate Volatility \u2192 Insurance Spiral", stat: "+8% insurance premiums forecast 2026" },
  { id: "en3", name: "Distributed Solar + Battery Buildout", stat: "54 GW of new US capacity commissioned 2025" },
  { id: "en4", name: "Copper Enters Supply Deficit", stat: "\u22121M metric ton deficit entering 2026" },
  { id: "en5", name: "LNG Export Glut + Gulf Expansion", stat: "Golden Pass LNG: 5.2M tons/yr capacity" },
];

const connButtons: { id: ConnectionId; label: string }[] = [
  { id: "c1", label: "\u26A1 Power \u2192 Location" },
  { id: "c2", label: "\uD83C\uDF0A Climate Risk" },
  { id: "c3", label: "\uD83D\uDD0B Grid-Powered RE" },
  { id: "c4", label: "\uD83D\uDD27 Copper Crunch" },
  { id: "c5", label: "\u26FD LNG \u2192 Gulf RE" },
  { id: "c6", label: "\uD83D\uDCC8 Rate Trap" },
];

export default function RealEstateEnergyPage() {
  const [activeConn, setActiveConn] = useState<ConnectionId | null>("c1");

  const toggleConn = (id: ConnectionId) => {
    setActiveConn((prev) => (prev === id ? null : id));
  };

  const data = activeConn ? connections[activeConn] : null;

  return (
    <>
      <style>{`
        :root {
          --bg: #0c0f14;
          --bg2: #12161e;
          --bg3: #1a1f2b;
          --gold: #c9a84c;
          --gold-lt: #e8c97a;
          --amber: #d4622a;
          --teal: #3a8fa0;
          --slate: #8b95a8;
          --text: #e8e4dc;
          --text-dim: #7a8294;
          --border: rgba(201,168,76,0.18);
          --re-color: #3a8fa0;
          --en-color: #d4622a;
          --conn-color: #c9a84c;
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          background: var(--bg);
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          min-height: 100vh;
          overflow-x: hidden;
        }
        body::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 0;
          opacity: 0.4;
        }
        .ree-header {
          padding: 3rem 2.5rem 2rem;
          border-bottom: 1px solid var(--border);
          position: relative;
          z-index: 1;
        }
        .ree-eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 0.75rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .ree-eyebrow::after {
          content: '';
          flex: 1;
          max-width: 80px;
          height: 1px;
          background: var(--gold);
          opacity: 0.4;
        }
        .ree-h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 400;
          line-height: 1.15;
          max-width: 700px;
          color: var(--text);
        }
        .ree-h1 em {
          font-style: italic;
          color: var(--gold-lt);
        }
        .ree-subtitle {
          margin-top: 0.75rem;
          color: var(--text-dim);
          font-size: 0.9rem;
          max-width: 560px;
          line-height: 1.6;
          font-weight: 300;
        }
        .ree-legend {
          display: flex;
          gap: 2rem;
          margin-top: 1.5rem;
          flex-wrap: wrap;
        }
        .ree-legend-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.78rem;
          font-family: 'DM Mono', monospace;
          letter-spacing: 0.06em;
          color: var(--slate);
        }
        .ree-legend-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        .ree-main {
          display: grid;
          grid-template-columns: 1fr 400px;
          min-height: calc(100vh - 160px);
          position: relative;
          z-index: 1;
        }
        .ree-map-area {
          padding: 2rem;
          position: relative;
        }
        .ree-map-title {
          font-family: 'DM Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--text-dim);
          margin-bottom: 1.5rem;
        }
        .ree-node-column {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .ree-node-card {
          background: var(--bg2);
          border: 1px solid transparent;
          border-radius: 4px;
          padding: 0.9rem 1rem;
          cursor: pointer;
          transition: all 0.25s ease;
          position: relative;
          animation: reeFadeIn 0.5s ease both;
        }
        .ree-node-card.re { border-left: 3px solid var(--re-color); }
        .ree-node-card.en { border-right: 3px solid var(--en-color); }
        .ree-node-card:hover { background: var(--bg3); transform: translateY(-1px); }
        .ree-node-label {
          font-family: 'DM Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--slate);
          margin-bottom: 0.3rem;
        }
        .ree-node-name {
          font-size: 0.85rem;
          font-weight: 500;
          line-height: 1.3;
          color: var(--text);
        }
        .ree-node-stat {
          font-family: 'DM Mono', monospace;
          font-size: 0.7rem;
          color: var(--gold);
          margin-top: 0.35rem;
        }
        .ree-conn-btn {
          background: var(--bg3);
          border: 1px solid var(--gold);
          border-radius: 20px;
          padding: 0.35rem 0.7rem;
          font-family: 'DM Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.08em;
          color: var(--gold);
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s;
        }
        .ree-conn-btn:hover, .ree-conn-btn.active {
          background: var(--gold);
          color: var(--bg);
        }
        .ree-panel {
          border-left: 1px solid var(--border);
          background: var(--bg2);
          position: sticky;
          top: 0;
          height: 100vh;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
        }
        .ree-panel-default {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          text-align: center;
          color: var(--text-dim);
        }
        .ree-panel-default svg { opacity: 0.2; margin-bottom: 1rem; }
        .ree-panel-default p { font-size: 0.82rem; line-height: 1.6; max-width: 220px; }
        .ree-panel-header {
          padding: 1.5rem;
          border-bottom: 1px solid var(--border);
        }
        .ree-panel-tag {
          font-family: 'DM Mono', monospace;
          font-size: 0.58rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 0.6rem;
        }
        .ree-panel-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.25rem;
          font-weight: 400;
          line-height: 1.3;
          color: var(--text);
        }
        .ree-panel-body {
          padding: 1.5rem;
          flex: 1;
          overflow-y: auto;
        }
        .ree-connection-arrow {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: 1.2rem;
          padding: 0.75rem;
          background: var(--bg3);
          border-radius: 4px;
          font-size: 0.82rem;
        }
        .ree-arrow-from { font-weight: 500; color: var(--re-color); font-size: 0.78rem; }
        .ree-arrow-to { font-weight: 500; color: var(--en-color); font-size: 0.78rem; }
        .ree-arrow-icon { color: var(--gold); flex-shrink: 0; font-size: 1rem; }
        .ree-insight-block { margin-bottom: 1.2rem; }
        .ree-insight-label {
          font-family: 'DM Mono', monospace;
          font-size: 0.58rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--text-dim);
          margin-bottom: 0.4rem;
        }
        .ree-insight-text {
          font-size: 0.84rem;
          line-height: 1.65;
          color: var(--text);
          font-weight: 300;
        }
        .ree-stat-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin: 1rem 0;
        }
        .ree-stat-chip {
          background: rgba(201,168,76,0.1);
          border: 1px solid rgba(201,168,76,0.25);
          border-radius: 3px;
          padding: 0.35rem 0.65rem;
          font-family: 'DM Mono', monospace;
          font-size: 0.68rem;
          color: var(--gold-lt);
        }
        .ree-strategy-block {
          background: linear-gradient(135deg, rgba(58,143,160,0.08), rgba(201,168,76,0.06));
          border: 1px solid rgba(201,168,76,0.2);
          border-radius: 4px;
          padding: 1rem;
          margin-top: 1rem;
        }
        .ree-strategy-title {
          font-family: 'DM Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 0.6rem;
        }
        .ree-strategy-text {
          font-size: 0.82rem;
          line-height: 1.65;
          color: var(--text);
          font-weight: 300;
        }
        .ree-risk-bar {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
        }
        .ree-risk-label {
          font-family: 'DM Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-dim);
          white-space: nowrap;
        }
        .ree-risk-track {
          flex: 1;
          height: 4px;
          background: var(--bg3);
          border-radius: 2px;
          overflow: hidden;
        }
        .ree-risk-fill {
          height: 100%;
          border-radius: 2px;
          transition: width 0.6s ease;
        }
        .ree-risk-value {
          font-family: 'DM Mono', monospace;
          font-size: 0.68rem;
          color: var(--gold);
          min-width: 30px;
          text-align: right;
        }
        .ree-sources {
          margin-top: 2.5rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
        }
        .ree-source-text {
          font-family: 'DM Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.1em;
          color: var(--text-dim);
        }
        @media (max-width: 900px) {
          .ree-main { grid-template-columns: 1fr; }
          .ree-panel { position: static; height: auto; border-left: none; border-top: 1px solid var(--border); max-height: 600px; }
        }
        @keyframes reeFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .ree-panel-content { animation: reeFadeIn 0.3s ease; }
      `}</style>
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Mono:wght@300;400;500&family=DM+Sans:wght@300;400;500&display=swap"
        rel="stylesheet"
      />
      <header className="ree-header">
        <div className="ree-eyebrow">Strategic Intelligence &middot; February 2026</div>
        <h1 className="ree-h1">
          Where <em>Real Estate</em> &amp; <em>Energy</em>
          <br />
          Secretly Collide
        </h1>
        <p className="ree-subtitle">
          Six unexpected market linkages shaping strategic decisions in 2026 — and the
          planning imperatives they create.
        </p>
        <div className="ree-legend">
          <div className="ree-legend-item">
            <div className="ree-legend-dot" style={{ background: "var(--re-color)" }} />
            Real Estate Trend
          </div>
          <div className="ree-legend-item">
            <div className="ree-legend-dot" style={{ background: "var(--en-color)" }} />
            Energy Trend
          </div>
          <div className="ree-legend-item">
            <div className="ree-legend-dot" style={{ background: "var(--gold)" }} />
            Hidden Connection
          </div>
        </div>
      </header>

      <div className="ree-main">
        <div className="ree-map-area">
          <div className="ree-map-title">
            / Select a connection to explore its strategic implications
          </div>
          <div
            style={{
              position: "relative",
              display: "grid",
              gridTemplateColumns: "1fr 160px 1fr",
              gap: 0,
              alignItems: "center",
            }}
          >
            {/* RE Nodes */}
            <div className="ree-node-column">
              {reNodes.map((node, i) => (
                <div
                  key={node.id}
                  className="ree-node-card re"
                  style={{ animationDelay: `${(i + 1) * 0.1}s` }}
                >
                  <div className="ree-node-label">Real Estate</div>
                  <div className="ree-node-name">{node.name}</div>
                  <div className="ree-node-stat">{node.stat}</div>
                </div>
              ))}
            </div>

            {/* Connection Buttons */}
            <div
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "1rem",
                padding: "0 1rem",
              }}
            >
              {connButtons.map((btn) => (
                <button
                  key={btn.id}
                  className={`ree-conn-btn${activeConn === btn.id ? " active" : ""}`}
                  onClick={() => toggleConn(btn.id)}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Energy Nodes */}
            <div className="ree-node-column">
              {enNodes.map((node, i) => (
                <div
                  key={node.id}
                  className="ree-node-card en"
                  style={{ animationDelay: `${(i + 1) * 0.1}s`, textAlign: "left" }}
                >
                  <div className="ree-node-label">Energy</div>
                  <div className="ree-node-name">{node.name}</div>
                  <div className="ree-node-stat">{node.stat}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="ree-sources">
            <span className="ree-source-text">
              SOURCES: J.P. Morgan &middot; S&amp;P Global Energy &middot; BloombergNEF
              &middot; Cotality &middot; BCSE &middot; EIA &middot; WEF &middot; PwC
            </span>
            <span className="ree-source-text">DATA AS OF: Feb 2026</span>
          </div>
        </div>

        {/* Panel */}
        <div className="ree-panel">
          {!data ? (
            <div className="ree-panel-default">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18" stroke="#c9a84c" strokeWidth="1.5" />
                <line x1="12" y1="20" x2="28" y2="20" stroke="#c9a84c" strokeWidth="1.5" />
                <polyline
                  points="22,15 28,20 22,25"
                  stroke="#c9a84c"
                  strokeWidth="1.5"
                  fill="none"
                />
              </svg>
              <p>
                Click any{" "}
                <strong style={{ color: "var(--gold)" }}>golden connection</strong> to
                explore what it means for your strategic planning.
              </p>
            </div>
          ) : (
            <div className="ree-panel-content" key={activeConn}>
              <div className="ree-panel-header">
                <div className="ree-panel-tag">{data.tag}</div>
                <div className="ree-panel-title">{data.title}</div>
              </div>
              <div className="ree-panel-body">
                <div className="ree-connection-arrow">
                  <span className="ree-arrow-from">{data.from}</span>
                  <span className="ree-arrow-icon">&rarr;</span>
                  <span className="ree-arrow-to">{data.to}</span>
                </div>
                <div className="ree-insight-block">
                  <div className="ree-insight-label">What&apos;s happening</div>
                  <div className="ree-insight-text">{data.happening}</div>
                </div>
                <div className="ree-stat-chips">
                  {data.chips.map((chip) => (
                    <div key={chip} className="ree-stat-chip">
                      {chip}
                    </div>
                  ))}
                </div>
                <div className="ree-insight-block">
                  <div className="ree-insight-label">Why it&apos;s unexpected</div>
                  <div className="ree-insight-text">{data.unexpected}</div>
                </div>
                <div className="ree-strategy-block">
                  <div className="ree-strategy-title">
                    &#x22B3; Strategic Planning Imperative
                  </div>
                  <div className="ree-strategy-text">{data.strategy}</div>
                </div>
                {data.bars.map((bar) => (
                  <div key={bar.label} className="ree-risk-bar">
                    <span className="ree-risk-label">{bar.label}</span>
                    <div className="ree-risk-track">
                      <div
                        className="ree-risk-fill"
                        style={{ width: bar.width, background: bar.color }}
                      />
                    </div>
                    <span className="ree-risk-value">{bar.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
