"use client";

import { useState } from "react";

interface AppIdentity {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

const appIdentities: AppIdentity[] = [
  {
    id: "the-oracle",
    name: "The Oracle",
    description: "AI-powered predictions and insights for your daily decisions.",
    icon: "🔮",
    color: "#7C3AED",
  },
  {
    id: "later-pile",
    name: "Later Pile",
    description: "Save anything for later. Read it when you're ready.",
    icon: "📚",
    color: "#F59E0B",
  },
  {
    id: "unsend",
    name: "Unsend",
    description: "Take back what you said before it's too late.",
    icon: "✉️",
    color: "#EF4444",
  },
  {
    id: "body-clock",
    name: "Body Clock",
    description: "Track your circadian rhythm and optimize your day.",
    icon: "⏰",
    color: "#10B981",
  },
];

export default function SetupAppIdentities() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [step, setStep] = useState<"select" | "done">("select");

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function handleFinish() {
    setStep("done");
  }

  if (step === "done") {
    const chosen = appIdentities.filter((app) => selected.has(app.id));
    return (
      <div style={styles.container}>
        <h1 style={styles.heading}>You&rsquo;re all set!</h1>
        <p style={styles.subheading}>
          {chosen.length === 0
            ? "No apps selected. You can configure them later."
            : `${chosen.length} app${chosen.length > 1 ? "s" : ""} activated.`}
        </p>
        <div style={styles.grid}>
          {chosen.map((app) => (
            <div key={app.id} style={{ ...styles.card, borderColor: app.color }}>
              <span style={styles.icon}>{app.icon}</span>
              <span style={styles.cardName}>{app.name}</span>
            </div>
          ))}
        </div>
        <button style={styles.secondaryBtn} onClick={() => setStep("select")}>
          Back to setup
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Set Up Your Apps</h1>
      <p style={styles.subheading}>Choose the apps you want to activate.</p>
      <div style={styles.grid}>
        {appIdentities.map((app) => {
          const isSelected = selected.has(app.id);
          return (
            <button
              key={app.id}
              onClick={() => toggle(app.id)}
              style={{
                ...styles.card,
                borderColor: isSelected ? app.color : "#333",
                background: isSelected ? `${app.color}18` : "#111",
              }}
            >
              <span style={styles.icon}>{app.icon}</span>
              <strong style={styles.cardName}>{app.name}</strong>
              <span style={styles.cardDesc}>{app.description}</span>
              <span
                style={{
                  ...styles.check,
                  opacity: isSelected ? 1 : 0,
                  background: app.color,
                }}
              >
                ✓
              </span>
            </button>
          );
        })}
      </div>
      <button
        style={{
          ...styles.primaryBtn,
          opacity: selected.size === 0 ? 0.5 : 1,
        }}
        disabled={selected.size === 0}
        onClick={handleFinish}
      >
        Continue with {selected.size} app{selected.size !== 1 ? "s" : ""}
      </button>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem",
    fontFamily: "system-ui, -apple-system, sans-serif",
    background: "#0A0A0A",
    color: "#FAFAFA",
  },
  heading: {
    fontSize: "2rem",
    fontWeight: 700,
    margin: "0 0 0.5rem",
  },
  subheading: {
    fontSize: "1rem",
    color: "#888",
    margin: "0 0 2rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "1rem",
    maxWidth: "480px",
    width: "100%",
    marginBottom: "2rem",
  },
  card: {
    position: "relative" as const,
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    gap: "0.5rem",
    padding: "1.5rem 1rem",
    borderRadius: "12px",
    border: "2px solid #333",
    cursor: "pointer",
    textAlign: "center" as const,
    transition: "all 0.15s ease",
    color: "#FAFAFA",
  },
  icon: {
    fontSize: "2rem",
  },
  cardName: {
    fontSize: "1rem",
    fontWeight: 600,
  },
  cardDesc: {
    fontSize: "0.8rem",
    color: "#AAA",
    lineHeight: 1.4,
  },
  check: {
    position: "absolute" as const,
    top: "8px",
    right: "8px",
    width: "22px",
    height: "22px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "0.75rem",
    color: "#fff",
    transition: "opacity 0.15s ease",
  },
  primaryBtn: {
    padding: "0.75rem 2rem",
    fontSize: "1rem",
    fontWeight: 600,
    borderRadius: "8px",
    border: "none",
    background: "#FAFAFA",
    color: "#0A0A0A",
    cursor: "pointer",
  },
  secondaryBtn: {
    padding: "0.6rem 1.5rem",
    fontSize: "0.9rem",
    borderRadius: "8px",
    border: "1px solid #333",
    background: "transparent",
    color: "#AAA",
    cursor: "pointer",
    marginTop: "1rem",
  },
};
