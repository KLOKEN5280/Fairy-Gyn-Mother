# Owner guide: running your Fairy Gyn Mother site

Everything here is in accounts you own: the code in your GitHub, the hosting in your Vercel, and the AI in your Anthropic account. Nobody else can pause or lock you out.

## 1. Put the site online (one time, about 15 minutes)

1. **Vercel account.** Go to vercel.com and choose *Sign up* > *Continue with GitHub*, using your GitHub account (kloken5280). The free Hobby plan is fine to start; a business site should move to Pro ($20/month) later.
2. **Import the site.** In Vercel click *Add New…* > *Project*, find **fairy-gyn-mother** in the list and click *Import*. Leave the settings as they are.
3. **Add your secrets** before clicking *Deploy*: open *Environment Variables* and add three:
   - `ANTHROPIC_API_KEY`: from console.anthropic.com > *API Keys* > *Create Key* (add a payment method and a monthly spend limit under *Billing*).
   - `OWNER_PASSWORD`: a new, long password for your owner console. Don't reuse the old one.
   - `OWNER_SESSION_SECRET`: any long random string (mash the keyboard for 40+ characters).
4. Click **Deploy**. In a minute or two you'll get a link like `fairy-gyn-mother.vercel.app`.

## 2. Use your own domain (fairygynmother.org)

In Vercel open the project > *Settings* > *Domains* > add `fairygynmother.org` and `www.fairygynmother.org`. Vercel shows one or two DNS records; add them where the domain is registered (the same place your Google Workspace email was set up). Leave the existing MX records alone so email keeps working.

## 3. Edit content (no coding)

All content lives in the `data/` folder on GitHub. To edit: open the file on github.com, click the pencil icon, make the change, then *Commit changes*. Vercel republishes automatically in about a minute.

- **`data/experts.json`**: the directory. Each person has a name, credential, title, `lanes` (P2P, P2Pt, Pt2Pt, LNP, DC, WF), a `specialty` for physicians, `spaces` (Advocacy, Education, Innovation), `topics` (first one is the primary topic; use the wording in `lib/taxonomy.ts`), `availableFor`, a short bio and an optional link.
  - `endorsement` is how you know them: `"recommended"` shows the **Fairy Gyn Mother Recommended** badge, `"known"` shows **Known personally by Dr. Loken**, and `"member"` is anyone approved through the Join page. Recommended and known people rank first, but members always appear too.
  - `public`: `true` only for people who agreed to be listed (everyone who applies through Join has agreed). Never put emails or phone numbers in this file.
  - Replace or delete the entries marked `"sample": true`.
- **Join applications** arrive by email at info@fairygynmother.org. To approve one, copy an existing entry in `experts.json`, fill in their details, and set `endorsement` to `"member"` (or higher if you know them).
- **`data/episodes.json`**: podcast episodes. Add `listenUrl` once an episode is live.
- **`data/partners.json`**: partner organizations. Add a website link for Women's Health Advocates (WHA) when you have it.

Tip: copy an existing entry, paste it below, and change the values. Keep the commas and quotes.

## 4. The AI agents

- **Concierge (`/ask`)** is public. Visitors must tick a disclaimer first. It only recommends people in your directory and never gives personal medical advice; emergencies are pointed to 911/988.
- **Owner console (`/owner`)** is private. Four assistants: *Podcast prep* (full scripts in your Episode 1 format), *Outreach & emails*, *Match experts* and *Social posts*.
- Each visitor is limited to about 20 concierge messages per 10 minutes. Your Anthropic spend limit is the real cap; set one.

## 5. If something breaks

- Site down or not updating: Vercel > project > *Deployments* shows the error on the latest deploy.
- AI says it isn't switched on: the `ANTHROPIC_API_KEY` is missing or out of credit.
- Forgot the owner password: change `OWNER_PASSWORD` in Vercel > *Settings* > *Environment Variables*, then *Redeploy*.
