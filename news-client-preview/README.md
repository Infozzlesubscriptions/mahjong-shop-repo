# News and Blog preview

This standalone Next.js app contains the client-facing News and Blog preview. Its source is kept separately from the main website so that preview-only routes and interactions do not affect the main app.

## Run locally

```bash
cd news-client-preview
npm ci
npm run dev -- -p 3001
```

Open `http://localhost:3001/news` or `http://localhost:3001/blog`. Blog cards open individual `/blog/[slug]` pages; News photo stories switch within `/news` and can be shared using their URL fragment.

The current preview is available at https://mahjong-news-preview.vercel.app/news. To connect that Vercel project to this repository, set its root directory to `news-client-preview`.
