# 🎁 Gift Suggester

AI-powered gift suggestion tool. Users pick who the gift is for, the occasion, budget and interests — and get 6 personalised ideas instantly, each with an Amazon affiliate link.

---

## Project Structure

```
gift-suggester/
├── api/
│   └── subscribe.js       # Mailchimp proxy (serverless function)
├── src/
│   ├── main.jsx           # React entry point
│   └── GiftSuggester.jsx  # Main app component
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── .env.local             # Local env vars (never commit this)
```

---

## Local Development

**1. Install dependencies**
```bash
npm install
```

**2. Create a `.env.local` file** in the project root:
```
MAILCHIMP_API_KEY=your_api_key_here
MAILCHIMP_AUDIENCE_ID=your_audience_id_here
MAILCHIMP_SERVER=us21
```

**3. Run locally**
```bash
npm run dev
```

Open http://localhost:5173

> Note: The `/api/subscribe` serverless function only runs on Vercel.
> For local testing of the email signup, use `vercel dev` instead (see below).

**Local testing with Vercel (includes API routes)**
```bash
npm install -g vercel
vercel dev
```

---

## Deploy to Vercel

**1. Install Vercel CLI**
```bash
npm install -g vercel
```

**2. Deploy**
```bash
vercel
```
Follow the prompts. Choose "React" if asked for framework.

**3. Add environment variables**

Go to your Vercel dashboard → your project → **Settings → Environment Variables** and add:

| Variable | Value |
|---|---|
| `MAILCHIMP_API_KEY` | Your Mailchimp API key |
| `MAILCHIMP_AUDIENCE_ID` | Your Mailchimp Audience ID |
| `MAILCHIMP_SERVER` | Your server prefix e.g. `us21` |

**4. Redeploy to apply env vars**
```bash
vercel --prod
```

---

## Finding Your Mailchimp Details

- **API Key**: Mailchimp → Account → Extras → API Keys → Create A Key
- **Audience ID**: Mailchimp → Audience → Manage Audience → Settings → Audience name and defaults → Audience ID
- **Server prefix**: The subdomain in your Mailchimp URL e.g. `us21.admin.mailchimp.com` → prefix is `us21`

---

## Monetisation

### Amazon Affiliate Links
1. Sign up at https://affiliate-program.amazon.com
2. Once approved, get your tracking ID (e.g. `mysite-20`)
3. In `GiftSuggester.jsx`, replace `yourtag-20` with your tracking ID:
   ```js
   href={`https://www.amazon.com/s?k=${encodeURIComponent(gift.name)}&tag=YOUR-TAG-HERE`}
   ```

### Google AdSense
1. Sign up at https://adsense.google.com
2. Add your site and get approved (requires some traffic first)
3. Paste the AdSense script into `index.html`

---

## Customisation Tips

- **Change the app name**: Edit the `<title>` in `index.html` and the `<h1>` in `GiftSuggester.jsx`
- **Add more relationships/occasions**: Edit the arrays at the top of `GiftSuggester.jsx`
- **Change colours**: Each pill group has its own `activeColor` prop
- **More gift results**: Change the number `6` in the AI prompt inside the `generate` function

---

## Tech Stack

- React 18
- Vite
- Vercel (hosting + serverless functions)
- Anthropic Claude API (gift generation)
- Mailchimp API (email capture)
