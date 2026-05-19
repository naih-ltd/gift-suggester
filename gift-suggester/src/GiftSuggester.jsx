import { useState } from "react";

const ANTHROPIC_API = "https://api.anthropic.com/v1/messages";

const relationships = ["Parent", "Sibling", "Partner", "Friend", "Child", "Grandparent", "Colleague", "Teacher"];
const occasions = ["Birthday", "Christmas", "Anniversary", "Graduation", "Just Because", "Wedding", "New Baby", "Thank You"];
const budgets = ["Under $25", "$25–$50", "$50–$100", "$100–$200", "$200+"];
const interests = ["Outdoors & Nature", "Tech & Gadgets", "Cooking & Food", "Books & Learning", "Art & Creativity", "Fitness & Wellness", "Travel", "Gaming", "Music", "Home & Garden"];

function Pill({ label, selected, onClick, activeColor }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "7px 15px", borderRadius: "999px",
        border: `1.5px solid ${selected ? activeColor : "#2e2e2e"}`,
        background: selected ? activeColor : "transparent",
        color: selected ? "#111" : "#888", cursor: "pointer",
        fontSize: "13px", fontFamily: "'DM Sans', sans-serif",
        fontWeight: selected ? "700" : "400", transition: "all 0.15s ease", whiteSpace: "nowrap",
      }}
    >{label}</button>
  );
}

function Section({ label, children }) {
  return (
    <div style={{ marginBottom: "24px" }}>
      <p style={{
        margin: "0 0 10px", fontSize: "11px", color: "#555",
        textTransform: "uppercase", letterSpacing: "0.1em",
        fontFamily: "'DM Sans', sans-serif", fontWeight: "600",
      }}>{label}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>{children}</div>
    </div>
  );
}

function GiftCard({ gift, index }) {
  return (
    <div style={{
      background: "#111", border: "1px solid #222", borderRadius: "14px",
      padding: "20px", animation: `fadeUp 0.35s ease ${index * 0.07}s both`,
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: 0, left: 0, width: "3px", height: "100%",
        background: `hsl(${(index * 53 + 20) % 360}, 75%, 62%)`,
        borderRadius: "3px 0 0 3px",
      }} />
      <div style={{ paddingLeft: "10px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "10px" }}>
          <h3 style={{
            margin: 0, color: "#f0f0f0", fontSize: "15px",
            fontFamily: "'DM Sans', sans-serif", fontWeight: "600", lineHeight: 1.35,
          }}>{gift.name}</h3>
          <span style={{
            background: "#1a1a1a", color: "#6bcb77", fontSize: "11px",
            padding: "3px 9px", borderRadius: "999px", whiteSpace: "nowrap",
            fontFamily: "'DM Sans', sans-serif", border: "1px solid #2a2a2a", flexShrink: 0,
          }}>{gift.price}</span>
        </div>
        <p style={{
          color: "#777", fontSize: "13px", marginTop: "8px",
          lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif", marginBottom: "12px",
        }}>{gift.reason}</p>
        <a
          href={`https://www.amazon.com/s?k=${encodeURIComponent(gift.name)}&tag=yourtag-20`}
          target="_blank" rel="noopener noreferrer"
          style={{
            color: "#ffd93d", textDecoration: "none", fontSize: "12px",
            fontFamily: "'DM Sans', sans-serif", fontWeight: "600",
          }}
        >Find on Amazon →</a>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// EmailCapture — wired to /api/subscribe
// which proxies to Mailchimp server-side so
// your API key is never exposed in the browser.
// ─────────────────────────────────────────────
function EmailCapture() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [focused, setFocused] = useState(false);

  const handleSubmit = async () => {
    if (!email || !email.includes("@")) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("done");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") return (
    <div style={{
      marginTop: "28px", padding: "18px 20px",
      background: "#0d1a0d", border: "1px solid #1e3a1e",
      borderRadius: "12px", textAlign: "center",
      animation: "fadeUp 0.3s ease both",
    }}>
      <span style={{ color: "#6bcb77", fontFamily: "'DM Sans', sans-serif", fontSize: "14px" }}>
        ✓ You're on the list — weekly gift ideas incoming!
      </span>
    </div>
  );

  return (
    <div style={{
      marginTop: "28px", padding: "20px",
      background: "#0e0e0e", border: "1px solid #222",
      borderRadius: "12px", animation: "fadeUp 0.35s ease 0.4s both",
    }}>
      <p style={{
        margin: "0 0 4px", color: "#ccc", fontSize: "14px",
        fontFamily: "'DM Sans', sans-serif", fontWeight: "600",
      }}>✉️ Get weekly gift ideas in your inbox</p>
      <p style={{
        margin: "0 0 14px", color: "#555", fontSize: "12px",
        fontFamily: "'DM Sans', sans-serif",
      }}>No spam. Unsubscribe anytime.</p>
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        <input
          type="email" value={email}
          onChange={e => setEmail(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={e => e.key === "Enter" && handleSubmit()}
          placeholder="your@email.com"
          style={{
            flex: 1, minWidth: "160px", padding: "10px 14px",
            background: "#0a0a0a",
            border: `1px solid ${focused ? "#ffd93d" : "#2a2a2a"}`,
            borderRadius: "8px", color: "#fff", fontSize: "13px",
            fontFamily: "'DM Sans', sans-serif", outline: "none",
            transition: "border-color 0.2s",
          }}
        />
        <button
          onClick={handleSubmit}
          disabled={status === "loading"}
          style={{
            padding: "10px 18px", background: "#ffd93d", border: "none",
            borderRadius: "8px", color: "#111", fontWeight: "700",
            fontFamily: "'DM Sans', sans-serif", fontSize: "13px",
            cursor: status === "loading" ? "not-allowed" : "pointer",
            opacity: status === "loading" ? 0.7 : 1,
          }}
        >{status === "loading" ? "..." : "Subscribe"}</button>
      </div>
      {status === "error" && (
        <p style={{ margin: "8px 0 0", fontSize: "12px", color: "#ff6b6b", fontFamily: "'DM Sans', sans-serif" }}>
          Something went wrong. Please try again.
        </p>
      )}
      <p style={{ margin: "10px 0 0", fontSize: "11px", color: "#3a3a3a", fontFamily: "'DM Sans', sans-serif" }}>
        🔒 Your email is never shared or sold.
      </p>
    </div>
  );
}

function ShareBar({ relationship, occasion }) {
  const [copied, setCopied] = useState(false);
  const url = "https://giftoracleapp.com"; // replace with your real domain
  const text = `Found the perfect ${occasion} gift for my ${relationship} using this AI gift tool 🎁`;
  const open = (href) => window.open(href, "_blank");
  const copy = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div style={{ marginTop: "14px", display: "flex", gap: "8px", flexWrap: "wrap", animation: "fadeUp 0.35s ease 0.5s both" }}>
      {[
        { label: "Share on 𝕏", action: () => open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`) },
        { label: "WhatsApp", action: () => open(`https://wa.me/?text=${encodeURIComponent(text + " " + url)}`) },
        { label: copied ? "Copied ✓" : "Copy Link", action: copy },
      ].map(btn => (
        <button key={btn.label} onClick={btn.action} style={{
          padding: "8px 14px", background: "transparent",
          border: "1px solid #2a2a2a", borderRadius: "8px",
          color: copied && btn.label === "Copied ✓" ? "#6bcb77" : "#666",
          cursor: "pointer", fontSize: "12px",
          fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s",
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "#555"; e.currentTarget.style.color = "#ccc"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "#2a2a2a"; e.currentTarget.style.color = "#666"; }}
        >{btn.label}</button>
      ))}
    </div>
  );
}

export default function GiftSuggester() {
  const [relationship, setRelationship] = useState("");
  const [occasion, setOccasion] = useState("");
  const [budget, setBudget] = useState("");
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [extraInfo, setExtraInfo] = useState("");
  const [gifts, setGifts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasResults, setHasResults] = useState(false);

  const toggleInterest = (i) => setSelectedInterests(prev =>
    prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]
  );

  const ready = relationship && occasion && budget && selectedInterests.length > 0;

  const generate = async () => {
    if (!ready) return;
    setLoading(true);
    setError("");
    setGifts([]);
    setHasResults(false);

    const prompt = `You are a thoughtful gift advisor. Suggest 6 specific, creative gift ideas based on:
- Recipient: ${relationship}
- Occasion: ${occasion}
- Budget: ${budget}
- Interests: ${selectedInterests.join(", ")}
- Extra notes: ${extraInfo || "None"}

Return ONLY valid JSON, no markdown, no backticks:
{"gifts":[{"name":"Specific product name","price":"e.g. $45–$60","reason":"One clear sentence on why this gift fits perfectly.","tags":["tag1","tag2"]}]}`;

    try {
      const res = await fetch(ANTHROPIC_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content?.map(b => b.text || "").join("") || "";
      const parsed = JSON.parse(text.replace(/```json|```/g, "").trim());
      setGifts(parsed.gifts || []);
      setHasResults(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#0a0a0a", color: "#fff",
      fontFamily: "'DM Sans', sans-serif", padding: "36px 20px 60px",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700&display=swap');
        * { box-sizing: border-box; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        input::placeholder, textarea::placeholder { color: #3a3a3a; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 3px; }
      `}</style>

      <div style={{ maxWidth: "560px", margin: "0 auto" }}>

        {/* Title */}
        <div style={{ marginBottom: "32px", animation: "fadeUp 0.4s ease both" }}>
          <h1 style={{ fontSize: "22px", fontWeight: "700", margin: "0 0 4px", color: "#fff", letterSpacing: "-0.02em" }}>
            🎁 Gift Suggester
          </h1>
          <p style={{ color: "#555", fontSize: "13px", margin: 0 }}>
            Fill in the details below and get personalised gift ideas instantly.
          </p>
        </div>

        {/* Form */}
        <div style={{
          background: "#0e0e0e", border: "1px solid #1e1e1e",
          borderRadius: "16px", padding: "24px",
          animation: "fadeUp 0.4s ease 0.05s both",
        }}>
          <Section label="Who is it for?">
            {relationships.map(r => <Pill key={r} label={r} selected={relationship === r} onClick={() => setRelationship(r)} activeColor="#ff8a80" />)}
          </Section>

          <Section label="What's the occasion?">
            {occasions.map(o => <Pill key={o} label={o} selected={occasion === o} onClick={() => setOccasion(o)} activeColor="#ffd93d" />)}
          </Section>

          <Section label="Budget">
            {budgets.map(b => <Pill key={b} label={b} selected={budget === b} onClick={() => setBudget(b)} activeColor="#6bcb77" />)}
          </Section>

          <Section label="Their interests (pick all that apply)">
            {interests.map(i => <Pill key={i} label={i} selected={selectedInterests.includes(i)} onClick={() => toggleInterest(i)} activeColor="#4d96ff" />)}
          </Section>

          <div style={{ marginBottom: "20px" }}>
            <p style={{
              margin: "0 0 10px", fontSize: "11px", color: "#555",
              textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "600",
            }}>
              Anything else?{" "}
              <span style={{ color: "#3a3a3a", textTransform: "none", letterSpacing: 0, fontWeight: "400" }}>optional</span>
            </p>
            <textarea
              value={extraInfo}
              onChange={e => setExtraInfo(e.target.value)}
              placeholder="e.g. She loves dogs, turning 40, already has an air fryer..."
              rows={2}
              style={{
                width: "100%", background: "#0a0a0a", border: "1px solid #2a2a2a",
                borderRadius: "10px", padding: "12px 14px", color: "#ccc",
                fontSize: "13px", fontFamily: "'DM Sans', sans-serif",
                resize: "none", outline: "none", transition: "border-color 0.2s",
              }}
              onFocus={e => e.target.style.borderColor = "#444"}
              onBlur={e => e.target.style.borderColor = "#2a2a2a"}
            />
          </div>

          <button
            onClick={generate}
            disabled={!ready || loading}
            style={{
              width: "100%", padding: "14px",
              background: ready && !loading ? "#ffd93d" : "#1a1a1a",
              border: "none", borderRadius: "10px",
              color: ready && !loading ? "#111" : "#444",
              fontFamily: "'DM Sans', sans-serif", fontWeight: "700",
              fontSize: "15px", cursor: ready && !loading ? "pointer" : "not-allowed",
              transition: "all 0.2s ease",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
            }}
          >
            {loading ? (
              <>
                <span style={{
                  width: "14px", height: "14px", border: "2px solid #555",
                  borderTopColor: "#aaa", borderRadius: "50%",
                  animation: "spin 0.7s linear infinite", display: "inline-block",
                }} />
                Finding gifts...
              </>
            ) : ready ? "✨ Find Gift Ideas" : "Select options above to continue"}
          </button>

          {!ready && (
            <p style={{ textAlign: "center", color: "#333", fontSize: "12px", margin: "10px 0 0", fontFamily: "'DM Sans', sans-serif" }}>
              {[!relationship && "who it's for", !occasion && "the occasion", !budget && "a budget", selectedInterests.length === 0 && "at least one interest"]
                .filter(Boolean).join(" · ")} still needed
            </p>
          )}
        </div>

        {error && (
          <div style={{
            marginTop: "16px", padding: "14px 16px",
            background: "#1a0a0a", border: "1px solid #3a1a1a",
            borderRadius: "10px", color: "#ff6b6b",
            fontSize: "13px", fontFamily: "'DM Sans', sans-serif",
          }}>{error}</div>
        )}

        {/* Results */}
        {hasResults && gifts.length > 0 && (
          <div style={{ marginTop: "28px" }}>
            <p style={{
              color: "#555", fontSize: "12px", margin: "0 0 14px",
              fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase",
              letterSpacing: "0.08em", fontWeight: "600",
            }}>
              {gifts.length} ideas · {relationship} · {occasion} · {budget}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {gifts.map((gift, i) => <GiftCard key={i} gift={gift} index={i} />)}
            </div>
            <div style={{ marginTop: "16px" }}>
              <button
                onClick={generate}
                style={{
                  width: "100%", padding: "11px", background: "transparent",
                  border: "1px solid #2a2a2a", borderRadius: "9px",
                  color: "#888", cursor: "pointer", fontSize: "13px",
                  fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#ffd93d"; e.currentTarget.style.color = "#ffd93d"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#2a2a2a"; e.currentTarget.style.color = "#888"; }}
              >🔄 Generate new ideas</button>
            </div>
            <EmailCapture />
            <ShareBar relationship={relationship} occasion={occasion} />
          </div>
        )}

        <p style={{ textAlign: "center", color: "#2a2a2a", fontSize: "11px", marginTop: "40px", fontFamily: "'DM Sans', sans-serif" }}>
          Affiliate links help keep this free
        </p>
      </div>
    </div>
  );
}
