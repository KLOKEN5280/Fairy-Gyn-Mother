# Fairy Gyn Mother

*A place to find trusted resources for your healthcare needs.*

Website for Dr. Karla Loken, the Fairy Gyn Mother: connecting across healthcare spaces through Advocacy, Education and Innovation.

Owned and controlled by Karla. Built with Next.js and the Claude API, hosted on Vercel.

## What's here

| Page | What it does |
|---|---|
| `/` | Home: the three spaces, the story behind the name, latest episode |
| `/podcast` | Podcast episodes (from `data/episodes.json`) |
| `/experts` | Searchable, ranked expert directory (from `data/experts.json`) |
| `/connect` | Partner organizations (from `data/partners.json`) |
| `/ask` | **AI concierge** (public): matches visitors to experts and organizations, with a medical disclaimer they must accept first |
| `/work-with-me` | Services and contact |
| `/owner` | **Owner console** (password-protected): AI assistants for podcast prep, outreach emails, expert matching and social posts |

## Running it

See **[OWNER_GUIDE.md](OWNER_GUIDE.md)** for plain-language setup on Vercel and how to edit content.

For local development:

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Code map

- `app/` pages and API routes (`app/api/matchmaker`, `app/api/owner/*`)
- `lib/claude.ts` the single place the site calls Claude (model `claude-opus-5-5`)
- `lib/data.ts` content types and the expert ranking formula
- `lib/owner-auth.ts` owner console sign-in (signed, http-only cookie)
- `data/` all editable content
