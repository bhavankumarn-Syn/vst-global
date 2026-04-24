# Deploying to Vercel (Free)

Your site is a plain static site — nothing to build, nothing to install on the server. Pick whichever of the three methods below fits you best. All three give you a free `*.vercel.app` URL immediately, and you can point your own domain at it later.

---

## Option 1 — Drag & Drop (fastest, ~60 seconds)

1. Unzip `vs-global-group-website.zip` somewhere on your computer.
2. Go to **https://vercel.com/new** (sign up with GitHub, GitLab, or email — all free).
3. You'll see a page that says **"Import Git Repository"** — ignore that. At the bottom, look for **"Deploy a Template"** or go directly to **https://vercel.com/new/clone?demo-title=static**.
4. Actually, the simplest path: once logged in, go to your dashboard → **Add New → Project → Browse All Templates → Other → Static**, then drag the unzipped `site/` folder into the upload area.

> If the drag-and-drop flow isn't showing, use Option 2 below — the CLI takes about the same time.

---

## Option 2 — Vercel CLI (cleanest, recommended)

Assumes you have Node.js installed.

```bash
# 1. Install the Vercel CLI once (global)
npm install -g vercel

# 2. Go into the unzipped site folder
cd path/to/site

# 3. Deploy (first run will ask you to log in via browser)
vercel

# 4. When asked "Set up and deploy?"    → Y
#    "Which scope?"                     → your account
#    "Link to existing project?"        → N
#    "Project name?"                    → vs-global-group (or anything)
#    "Directory with your code?"        → ./  (just press Enter)
#    "Override settings?"               → N
```

You'll get a preview URL within 30 seconds, e.g. `vs-global-group-xyz.vercel.app`.

To promote that to your permanent production URL:

```bash
vercel --prod
```

---

## Option 3 — GitHub (best if you'll iterate on it)

1. Create a new repo on GitHub (e.g. `vs-global-site`).
2. From the unzipped `site/` folder:
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/vs-global-site.git
   git push -u origin main
   ```
3. Go to **https://vercel.com/new**, click **Import Git Repository**, pick the repo.
4. Leave every setting as the default and click **Deploy**.

From here, every `git push` auto-deploys. Great for editing copy or iterating on design.

---

## Connecting vsglobalgroup.com (optional)

Once the site is live on Vercel:

1. In your Vercel dashboard → your project → **Settings → Domains**.
2. Add `vsglobalgroup.com` and `www.vsglobalgroup.com`.
3. Vercel will show you the exact DNS records to add at your domain registrar (usually 2 records: an `A` record and a `CNAME`).
4. Add those records with your registrar. Propagation takes 5 min – 48 hours.

---

## What the `vercel.json` file does

I included a `vercel.json` in the site folder. You don't need to touch it — Vercel picks it up automatically. It does three small but useful things:

- **Clean URLs** — `/about` works instead of `/about.html`
- **Security headers** — standard headers like `X-Content-Type-Options`
- **Long caching** for CSS and JS so the site loads instantly on repeat visits

---

## Free tier limits

Vercel's free "Hobby" tier is generous: 100 GB bandwidth/month, unlimited personal projects, SSL included, and a custom domain. This site will never come close to the limits.

The only free-tier restriction worth knowing: commercial use on the Hobby tier is technically against their terms. If VS Global Group is using this as its primary marketing site, you'd upgrade to the Pro plan ($20/month) once it's live on the custom domain — or host it on Cloudflare Pages (also free and fine for commercial use) using the same files.
