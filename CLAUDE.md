# Project Context — Rahil Sharma Personal Website

Personal portfolio and blog for Rahil Sharma, Senior Software Engineer.

## Stack

- **Framework**: Next.js 16 (App Router) with TypeScript
- **Styling**: Tailwind CSS v4
- **Blog rendering**: `gray-matter` (frontmatter parsing) + `next-mdx-remote` (MDX rendering)
- **Runtime**: React 19, Node 20

## Directory Structure

```
src/
  app/
    page.tsx              # Home page — hero, projects, contact
    layout.tsx            # Root layout — imports Navbar + Footer
    globals.css           # Global styles
    blog/
      page.tsx            # Blog listing page
      [slug]/page.tsx     # Individual blog post page (dynamic route)
    cv/
      page.tsx            # CV page — embeds PDF viewer + download link
  components/
    Navbar.tsx            # Sticky top nav with mobile hamburger
    Footer.tsx            # Footer with GitHub / LinkedIn / Email links
  content/
    blog/                 # Blog posts live here as .md or .mdx files
  lib/
    posts.ts              # getAllPosts() and getPostBySlug() utilities
public/
  Rahil_Sharma_Resume.pdf # Resume PDF served at /cv
```

## Adding a Blog Post

1. Duplicate `src/content/blog/_template.md`
2. Rename it: `YYYY-MM-DD-short-title.md` (e.g. `2026-05-22-aws-cost-tips.md`)
3. Fill in the frontmatter:
   ```md
   ---
   title: "Post Title"
   date: "2026-05-22"
   excerpt: "Brief summary shown on the listing page."
   ---
   ```
4. Write the body in standard Markdown
5. The filename (without `.md`) becomes the URL slug: `/blog/aws-cost-tips`

Files starting with `_` are ignored by `getAllPosts()` — so `_template.md` never appears on the site.

## Key Patterns

- **Projects** are hardcoded in the `projects` array at the bottom of `src/app/page.tsx`
- **Social links / email** appear in both `src/app/page.tsx` (Contact section) and `src/components/Footer.tsx` — update both when changing them
- Blog posts are sorted newest-first by the `date` frontmatter field

## Running Locally

```bash
npm run dev   # starts at http://localhost:3000
npm run build # production build
npm run lint  # ESLint
```

## Deployment

Hosted on Vercel. Push to `main` triggers an automatic deploy.
