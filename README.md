# melnyk.ovh — Personal Blog & Portfolio

Personal homepage of Artem Melnyk — embedded software, robotics, AI, and DevOps.  
Built with [Next.js](https://nextjs.org/) (static export), deployed on OVH shared hosting via FTP.

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Writing a Blog Post

1. Create a new `.md` file in `content/blogs/` using the naming convention `YYYY-MM-DD-title.md`.
2. Add the required frontmatter:

```yaml
---
title: "Your Post Title"
date: "YYYY-MM-DD"
description: "One-sentence summary shown in cards and meta tags."
coverImage: "https://images.unsplash.com/..."
authorImage: "/avatars/Artem-Melnyk.jpeg"
authorName: "Artem Melnyk"
tags: ["Tag1", "Tag2"]
---
```

- `tags` — shown as pills on blog cards and the detail page; used for discoverability.
- `coverImage` — used as the Open Graph image when sharing on social platforms.
- Reading time is computed automatically (200 wpm).

---

## Building

```bash
npm run build
```

The build pipeline runs three steps in sequence:
1. `next build` — compiles and statically exports the site to `./out/`
2. `node scripts/generate-sitemap.js` — generates `out/sitemap.xml` from all blog and portfolio slugs
3. `git rev-parse HEAD > out/sha.ver` — stamps the deployed commit SHA


---

## Deploying to OVH

```bash
./depp.sh
```

Prompts for the OVH FTP password, then mirrors `./out/` to `/www` on `ftp.cluster129.hosting.ovh.net` using `lftp`.  
Only new and modified files are transferred; files removed from `./out/` are deleted from the server.

**Credentials (OVH Manager → Web Cloud → melnyk.ovh → FTP-SSH):**

| Field | Value |
|---|---|
| Host | `ftp.cluster129.hosting.ovh.net` |
| User | `melnyka` |
| FTP port | 21 |
| SFTP port | 22 |
| Remote web root | `/www` |

---

## SEO

Each blog post automatically generates:
- Per-page `<meta name="description">` from frontmatter `description`
- Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`)
- Twitter Card (`summary_large_image`)
- JSON-LD `Article` structured data
- A canonical `<link rel="canonical">` URL

The sitemap at `https://melnyk.ovh/sitemap.xml` is regenerated on every build.  
Submit it to [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters) after deploying.

---

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
