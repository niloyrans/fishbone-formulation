# Contributing

Thanks for helping make fishbone-formulation clearer and more accurate.

## Good contributions

- A suggested cause that is wrong, misleading, duplicated, or missing —
  say which template and bone, and why. Cite a source if you can.
- Wording a beginner would not understand. Simple English is a feature.
- Phone-layout or accessibility problems, with your device/browser.

## Scope rules (please keep)

- No DoE / experiment design. No built-in AI or AI generation inside the
  tool (the optional AI check stays copy-paste, with the user pasting).
  No parameter-value or target-product-profile forms. No accounts, servers,
  or tracking.
- Nothing is pre-tapped: the app never chooses causes for the user.
- Suggestions are possible causes, not proof. Avoid overclaims
  ("often" / "may" / "none detected" where that is the honest wording).
- New features must answer: what decision does this help the user make,
  and what happens if we leave it out?

## Development

Plain HTML/CSS/JS, no build step. Open `index.html` in a browser, or:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Run the data/logic checks before sending a pull request:

```bash
node tests/validate.mjs
```

Template content lives in `data.js`; app logic in `app.js`; styles in
`styles.css`. Keep changes small and test on a phone-sized screen too.
