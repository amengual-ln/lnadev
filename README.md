# create-svelte

## Christmas mode

Set `CHRISTMAS_MODE` in `src/lib/config.js` to `true` or `false`, then rebuild. It controls the Santa portrait, warm backdrop and snowfall together; `false` restores the original appearance. Snow is lighter on mobile and hidden for reduced-motion preferences. Run `node scripts/check-christmas.mjs` to check both configurations.

## Portfolio content and CV

Edit `src/jobs.js` to update public employment history. The landing and the on-demand `/cv.pdf` route read the same jobs; the PDF is generated for each request. Run `npm run check:cv` to verify PDF generation locally.

Everything you need to build a Svelte project, powered by [`create-svelte`](https://github.com/sveltejs/kit/tree/main/packages/create-svelte).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```bash
# create a new project in the current directory
npm create svelte@latest

# create a new project in my-app
npm create svelte@latest my-app
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```bash
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```bash
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://kit.svelte.dev/docs/adapters) for your target environment.
