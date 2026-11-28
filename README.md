# Portfolio

React + Vite portfolio. All text lives in `src/data.js`.

## Run locally
    npm install
    npm run dev

## Build
    npm run build     # output goes to dist/

## Contact form
Create a free form at formspree.io (or web3forms.com), then paste its URL into
`formEndpoint` in `src/data.js`. Messages arrive in your email.

## Deploy free
- Vercel or Netlify: push to GitHub, import the repo, accept the defaults (build: npm run build, output: dist).
- GitHub Pages: build, then publish the dist folder.
