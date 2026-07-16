# Ask-My-Resume LLM backend (optional upgrade)

This turns the "Ask my resume" chat widget from a keyword-matched FAQ bot
into a real LLM that answers freely, using **your resume as its only
source of truth**. It runs on Cloudflare Workers' free tier, and your API
key never touches the browser or the GitHub repo — it lives only as an
encrypted Cloudflare secret.

## Why a worker, and not just calling the API from the site?

A static site (GitHub Pages) is 100% browser-visible code. Any API key
baked into it can be extracted by anyone in seconds via dev tools, and
used to run up charges on your account. The worker is a tiny server that
sits between your site and the LLM provider — the browser talks to the
worker, and only the worker (which you control) holds the real key.

## Setup (~10 minutes, free)

### 1. Get an API key
- **Anthropic (Claude)**: [console.anthropic.com](https://console.anthropic.com) → API Keys → Create Key.
- **OpenAI**: [platform.openai.com/api-keys](https://platform.openai.com/api-keys) → Create new secret key.

Either works — pick one and note which, you'll set `API_PROVIDER` to match.

### 2. Install Wrangler (Cloudflare's CLI) and log in
```bash
npm install -g wrangler
wrangler login
```
This opens a browser to connect your (free) Cloudflare account.

### 3. Set your key as a secret (never goes into the repo)
```bash
cd worker
wrangler secret put API_KEY
```
Paste your Anthropic or OpenAI key when prompted.

### 4. Match the provider in `wrangler.toml`
Open `wrangler.toml` and confirm:
```toml
[vars]
API_PROVIDER = "anthropic"   # or "openai"
MODEL = "claude-3-5-haiku-latest"   # or "gpt-4o-mini" for OpenAI
```
(Check your provider's docs for the current recommended model name/pricing
before deploying — model names change over time.)

### 5. Deploy
```bash
wrangler deploy
```
This prints a URL like:
```
https://moinuddin-portfolio-chat.<your-subdomain>.workers.dev
```
Copy that URL.

### 6. Point the widget at your worker
Back in the main project, open `src/App.jsx` and find:
```js
const LLM_ENDPOINT = ""; // e.g. "https://moinuddin-portfolio-chat.xxx.workers.dev"
```
Paste your worker URL in there, then rebuild and redeploy your site
(`npm run build`, push to GitHub, GitHub Actions redeploys automatically).

### 7. (Recommended) Lock down CORS
In `worker.js`, change:
```js
const ALLOWED_ORIGIN = "*";
```
to your actual deployed site, e.g.:
```js
const ALLOWED_ORIGIN = "https://moinuddin-hmza.github.io";
```
then `wrangler deploy` again. This stops other sites from calling your
worker (and burning your API credits) using your key.

## Cost control

- Cloudflare Workers free tier: 100,000 requests/day — plenty for a
  portfolio site.
- The LLM API itself is pay-per-use on your account. A resume-length
  system prompt + short answers costs a fraction of a cent per question
  with either provider's cheap/fast model. If you're worried about abuse,
  add a Cloudflare **Rate Limiting rule** on this route (Dashboard →
  Security → WAF → Rate limiting rules) — e.g. 10 requests/minute per IP.

## If you skip this entirely

No problem — the widget automatically falls back to the local
keyword-matched FAQ bot (`FAQ_KB` in `src/App.jsx`) if `LLM_ENDPOINT` is
left empty. That version is free, has zero setup, and still answers the
common recruiter questions well.
