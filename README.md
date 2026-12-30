# debertjamie.com

[![CI](https://img.shields.io/github/actions/workflow/status/debertjamie/debertjamie.com/ci.yml?label=CI&logo=githubactions&logoColor=white&style=flat-square)](https://github.com/debertjamie/debertjamie.com/actions/workflows/ci.yml)
![Version](https://img.shields.io/github/package-json/v/debertjamie/debertjamie.com?color=16462b&style=flat-square)
![Next.js](https://img.shields.io/github/package-json/dependency-version/debertjamie/debertjamie.com/next?logo=nextdotjs&label=Next.js&color=16462b&style=flat-square)
![React](https://img.shields.io/github/package-json/dependency-version/debertjamie/debertjamie.com/react?logo=react&label=React&color=16462b&style=flat-square)
![Tailwind CSS](https://img.shields.io/github/package-json/dependency-version/debertjamie/debertjamie.com/dev/tailwindcss?logo=tailwindcss&label=Tailwind%20CSS&color=16462b&style=flat-square)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-16462b?logo=cloudflare&style=flat-square)

My personal website (and portfolio) about who I am, what I build, what I write and the photos I take 🌐

**[Visit debertjamie.com](https://debertjamie.com)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/images/home-dark.webp">
  <img src=".github/images/home-light.webp" alt="The home page: Debert Jamie Chanderson in large letters, over oak leaf shadows in window light" width="100%">
</picture>

> Great oaks from little acorns grow.  
> 行远自迩，登高自卑。

## The design

Every page is lit by the same window, with oak leaves moving outside it.

## Built with

| Part | Tools |
| --- | --- |
| App | [Next.js](https://nextjs.org) (App Router), React, TypeScript, Tailwind CSS |
| Hosting | [Cloudflare Workers](https://workers.cloudflare.com) through [OpenNext](https://opennext.js.org/cloudflare) |
| Writing | [Sanity](https://www.sanity.io) for posts, notes, projects, friends and the Now page |
| Photos | Cloudflare R2, with a small admin page for uploading behind [Clerk](https://clerk.com) |
| Data | [Neon](https://neon.com) Postgres with [Drizzle](https://orm.drizzle.team), and a Durable Object for the visitor count |
| Languages | [next-i18next](https://github.com/i18next/next-i18next) |
| Live stats | GitHub, WakaTime, Spotify and IQAir |

## Run it locally

Requirements: Node.js 24 and your own accounts for the services above

```bash
git clone https://github.com/debertjamie/debertjamie.com.git
cd debertjamie.com
npm install
npm run dev
```

Open <http://localhost:3000>. Add `?season=christmas`, `?season=newyear` or `?season=none` to the home page to preview a season.

<details>
<summary>Environment variables</summary>

Put these in a `.env` file in the project folder.

| Variables | Used for |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` | Posts, notes, projects, friends, Now |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `CLERK_USER_ID` | Admin sign-in. The first one is required to build |
| `DB_URL` | Photo list and short links |
| `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `NEXT_PUBLIC_R2_PUBLIC_URL` | Photo files |
| `EMAIL_API_KEY` | Contact form ([Static Forms](https://www.staticforms.dev)) |
| `NEXT_PUBLIC_WECHAT_URL` | WeChat QR code |
| `GITHUB_TOKEN`, `WAKATIME_API_KEY`, `IQAIR_API_KEY` | Live stats on About |
| `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN` | Song playing now on About |
| `VISITOR_IP_HASH_SECRET` | Optional: limits repeated visits in the visitor count |

</details>

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run lint` | Checks the code style |
| `npm run build` | Builds the site for production |
| `npm run preview` | Builds and runs it as a Cloudflare Worker on your computer |
| `npm run deploy` | Builds and deploys it to Cloudflare |

## Folder structure

```
debertjamie.com/
├── app/
│   ├── [lang]/           # pages in English and Chinese, one folder each
│   ├── api/
│   │   ├── email/        # contact form
│   │   ├── now-playing/  # current song on Spotify
│   │   └── visits/       # visitor count
│   ├── feed.xml/         # RSS feed
│   ├── l/[shortcut]/     # short links
│   └── globals.css       # colours, type and shared styles
├── src/
│   ├── components/       # grouped by page: home, about, blog, projects, ...
│   │   ├── commons/      # pieces shared between pages
│   │   ├── light/        # window light, leaves and fireworks
│   │   └── sanity/       # Sanity content: images, tables, galleries, ...
│   ├── dictionary/       # site texts, en and zh-CN
│   ├── hooks/            # reduced motion check
│   └── lib/              # Spotify, GitHub, WakaTime, email, seasons, SEO, ...
│       ├── counter/      # visitor counter
│       ├── db/           # database connection and tables
│       └── sanity/       # Sanity client and queries
├── public/               # images and icons
├── .github/              # CI, Dependabot and README pictures
├── custom-worker.ts      # Cloudflare entry point
├── proxy.ts              # picks the language and handles sign-in
└── wrangler.json         # Cloudflare settings
```

## Say hi

Found a mistake, or just want to talk? [Send me a message](https://debertjamie.com/en/contact).
