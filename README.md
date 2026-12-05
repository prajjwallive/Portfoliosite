# Prajjwal Adhikari, portfolio

A portfolio shaped like a Linux desktop: top panel with workspaces, a launcher, draggable windows and a working terminal.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

- Content lives in `src/data.js`. Empty `email`, `linkedin` and `resume` fields hide the matching buttons.
- The contact window posts to Formspree if `VITE_FORMSPREE_ENDPOINT` is set, otherwise it opens a `mailto:` to `profile.email`.
- In the terminal, try `help`.
