# NewsExplorer

NewsExplorer searches recent articles with the News API and lets a mock signed-in user save articles in the browser.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and set `VITE_NEWS_API_KEY` to your News API key.
3. Start the development server with `npm run dev`.

The key is used by the browser during local development, so it is visible to anyone using the app. Do not use a privileged or production secret as a Vite client-side environment variable. Production builds call the configured News API proxy instead.

## Mock account and saved articles

The sign-in and sign-up forms simulate a backend: any valid email and password are accepted. A mock token, user details, and saved articles are stored in `localStorage`; passwords are not stored. This is for frontend development only and is not secure authentication or cross-device persistence.

## Build

Run `npm run lint` and `npm run build` to validate and build the app. The production files are written to `dist`.

## Deployment

Deploy the Vite app to a static hosting provider such as Netlify using `npm run build` as the build command and `dist` as the publish directory. Production requests use `https://news-api-proxy.up.railway.app/news/v2/everything`. After deployment, add the deployed site URL here.

For GitHub Pages, configure the Vite `base` path to match the repository URL before deploying. Open a pull request from `stage-1-frontend-and-api` to `main` and submit that pull request's URL when the branch is ready.
