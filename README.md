# Foodie Planner (frontend)

Foodie Planner helps households plan their meals and waste less food. You choose the recipes you like, combine them into a week plan and get one grocery list for everything. Amounts are rounded to what you can buy in a shop.

This is the website. The API is in [min-food-waste-backend](https://github.com/YourBrotherAaron/min-food-waste-backend).

Built with React 19, TypeScript, Vite, TanStack Query, Zustand and Sass.

## Requirements

- Node.js 20
- The backend on http://localhost:8080 (see its README)

## Run it locally

```bash
npm ci
npm run dev
```

The website runs on http://localhost:3060 and sends everything under `/api` to the backend.

## Check your changes

```bash
npm run lint
npm run typecheck
npx playwright install   # only the first time: downloads the browsers
npx playwright test
```

The tests run in Chromium, Firefox and WebKit (Safari's engine). They use made-up answers from the API, so the backend doesn't have to run.

## Sources
Tanstack Querry:
-[@medium/React Query vs useEffect](https://medium.com/@mayank2803sharma/react-query-vs-useeffect-understanding-the-differences-d7ad480a0bab)
-[@Tanstack/latest](https://tanstack.com/query/latest) 

Zustand:
-[@Zustand.docks](https://zustand.docs.pmnd.rs/learn/getting-started/introduction)
-[@youtube/PedroTech](https://www.youtube.com/watch?v=-Y8brhQKvtA)