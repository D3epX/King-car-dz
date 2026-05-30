# Deploy Guide — King Car DZ on Vercel

This guide walks you through deploying the King Car DZ website to [Vercel](https://vercel.com) for free.

---

## Prerequisites

- A [GitHub](https://github.com) account
- A [Vercel](https://vercel.com) account (sign up with GitHub)
- Node.js 18+ installed locally (for testing)

---

## 1. Run Locally First

Before deploying, verify the site works on your machine:

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To test the production build locally:

```bash
npm run build
npm start
```

---

## 2. Push to GitHub

If you haven't already, initialize git and push to GitHub:

```bash
git init
git add .
git commit -m "Initial commit: King Car DZ website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/king-car-dz.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## 3. Deploy on Vercel

### Option A — Vercel Dashboard (Recommended)

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **Import Git Repository**
3. Select your `king-car-dz` repository
4. Vercel auto-detects Next.js — keep default settings:
   - **Framework Preset:** Next.js
   - **Build Command:** `next build`
   - **Output Directory:** `.next`
   - **Install Command:** `npm install`
5. Click **Deploy**
6. Wait ~2 minutes — your site will be live at `https://king-car-dz.vercel.app`

### Option B — Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (from project root)
vercel

# Follow prompts:
# - Set up and deploy? → Yes
# - Which scope? → Your account
# - Link to existing project? → No
# - Project name? → king-car-dz
# - Directory? → ./
# - Override settings? → No

# Deploy to production
vercel --prod
```

---

## 4. Custom Domain (Optional)

To use your own domain (e.g. `kingcardz.dz` or `kingcardz.com`):

1. Go to your project on [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click **Settings → Domains**
3. Add your domain name
4. Follow Vercel's DNS instructions:
   - Add an **A record** pointing to `76.76.21.21`
   - Or add a **CNAME record** pointing to `cname.vercel-dns.com`
5. SSL certificate is provisioned automatically

---

## 5. Environment Variables

This project requires **no environment variables** for basic deployment. All contact info is hardcoded in `src/lib/constants.ts`.

If you add a contact form backend later (e.g. Resend, Formspree), add variables in:
**Vercel Dashboard → Project → Settings → Environment Variables**

---

## 6. Automatic Deployments

Once connected to GitHub, Vercel automatically redeploys on every push to `main`:

```bash
git add .
git commit -m "Update content"
git push
```

Preview deployments are created for every pull request.

---

## 7. Performance Tips

Vercel automatically provides:
- Global CDN (Edge Network)
- Automatic HTTPS
- Image optimization via `next/image`
- Static page generation where possible

For best performance:
- Keep images under 500KB
- Use WebP format for custom images
- Run `npm run build` locally before pushing to catch errors early

---

## 8. Updating Contact Info

To update phone number, WhatsApp link, or Instagram handle, edit:

```
src/lib/constants.ts
```

Then commit and push — Vercel redeploys automatically.

---

## 9. Troubleshooting

| Problem | Solution |
|---------|----------|
| Build fails on Vercel | Run `npm run build` locally to see the error |
| Images not loading | Check `next.config.mjs` `remotePatterns` for Unsplash |
| 404 on routes | Ensure all pages are in `src/app/` directory |
| Slow first load | Normal for cold starts on free tier — subsequent loads are fast |

---

## 10. Project Structure

```
king_car_dz/
├── src/
│   ├── app/           # Pages (App Router)
│   │   ├── page.tsx   # Home
│   │   ├── services/
│   │   ├── about/
│   │   └── contact/
│   ├── components/    # Reusable UI components
│   └── lib/
│       └── constants.ts  # ← Edit contact info here
├── public/            # Static assets
├── deploy_guide.md    # This file
└── package.json
```

---

## Support

- Vercel docs: [vercel.com/docs](https://vercel.com/docs)
- Next.js docs: [nextjs.org/docs](https://nextjs.org/docs)

For site content changes, edit the files in `src/` and push to GitHub.
