<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1iVJBPX1Os8QdySUjWaist5LFtyeeVwjL

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy to Vercel

1. Create a project on Vercel and set the `GEMINI_API_KEY` environment variable in **Project Settings > Environment Variables**.
2. Push this repository (including the new [`vercel.json`](vercel.json)) or run `vercel --prod` locally.
3. The included configuration tells Vercel to execute `npm run build` and serve the generated `dist` directory via `@vercel/static-build`, so no further manual tweaks are required.
