# React Bits starter

A Vite + React + TypeScript starter with [React Bits](https://reactbits.dev/get-started/installation) set up. The animated headline uses the locally installed `SplitText` component (`src/component/SplitText.tsx`).

## Run locally

```sh
npm install
npm run dev
```

Use `npm run build` for a production build and `npm run lint` to check the source.

## Add more React Bits components

React Bits components are installed as source code, not a component library. This starter uses the TypeScript + CSS variant, installed with:

```sh
npx jsrepo@latest add https://reactbits.dev/r/SplitText-TS-CSS
```

Choose `./src/component` as the destination and accept dependency installation when prompted. For other components, replace `SplitText` with the component name; pick a `TS-CSS` variant unless you add Tailwind. See the [installation guide](https://reactbits.dev/get-started/installation) for the shadcn CLI and manual alternatives.

Edit `src/App.tsx` to change the page and `src/App.css` / `src/index.css` to change its appearance.
