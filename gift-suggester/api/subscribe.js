// /api/subscribe.js
// ─────────────────────────────────────────────────────────────
// Vercel serverless function — proxies email signups to
// Mailchimp so your API key is never exposed in the browser.
//
// Set these 3 environment variables in your Vercel dashboard:
//   MAILCHIMP_API_KEY     → your Mailchimp API key
//   MAILCHIMP_AUDIENCE_ID → your Mailchimp Audience/List ID
//   MAILCHIMP_SERVER      → server prefix, e.g. "us21"
// ─────────────────────────────────────────────────────────────

export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { email } = req.body;

  if (!email || !email.includes("@")) {
    return res.status(400).json({ error: "Valid email required" });
  }

  const API_KEY = process.env.MAILCHIMP_API_KEY;
  const AUDIENCE_ID = process.env.MAILCHIMP_AUDIENCE_ID;
  const SERVER = process.env.MAILCHIMP_SERVER; // e.g. "us21"

  if (!API_KEY || !AUDIENCE_ID || !SERVER) {
    return res.status(500).json({ error: "Mailchimp env vars not configured" });
  }

  try {
    const response = await fetch(
      `https://${SERVER}.api.mailchimp.com/3.0/lists/${AUDIENCE_ID}/members`,
      {
        method: "POST",
        headers: {
          Authorization: `apikey ${API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email_address: email,
          status: "subscribed",
          tags: ["gift-suggester"], // helps you track where signups came from
        }),
      }
    );

    const data = await response.json();

    // 200 = new subscriber, 400 with title "Member Exists" = already subscribed (treat as success)
    if (response.ok || data.title === "Member Exists") {
      return res.status(200).json({ success: true });
    }

    return res.status(400).json({ error: data.detail || "Subscription failed" });

  } catch (err) {
    return res.status(500).json({ error: "Server error. Please try again." });
  }
}
