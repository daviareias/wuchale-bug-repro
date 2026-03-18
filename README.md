# wuchale bug repro — adding a new locale crashes `npx wuchale`

## Bug description

When a new locale is added to `wuchale.config.js` after catalogs have already been generated for the existing locales, running `npx wuchale` crashes with a `TypeError` because the new locale has no `.po` file yet and the loader tries to read `msgstr` from `undefined`.

## Steps to reproduce

This repo already has catalogs generated for `["en", "es"]` (see `src/locales/`). The config has been updated to add a third locale `"pt"`.

```bash
pnpm install
npx wuchale   # 💥 crashes
```

### Expected behaviour

`npx wuchale` should treat the new locale as having empty translations and generate a fresh `pt.po` file, the same way it does on first run.

### Actual behaviour

```
TypeError: Cannot read properties of undefined (reading 'msgstr')
```

The crash happens in `POFile.load()` (`dist/pofile.js`) when it iterates over all configured locales to build the translations map. For the new locale there is no `.po` file yet, so `poIs.get(loc)` returns `undefined`, and the subsequent `poi.msgstr` access throws.

## Root cause (pointer)

`dist/pofile.js`, inside `POFile.load()`, the inner loop that builds `item.translations`:

```js
for (const loc of this.opts.locales) {
    const poi = poIs.get(loc);   // undefined for a brand-new locale
    item.translations.set(loc, poi.msgstr);  // 💥 TypeError
    ...
}
```

A `null`-check / fallback to an empty `PO.Item` for missing locales would fix it.

## Environment

- `wuchale` 0.21.2
- `@wuchale/svelte` 0.19.1
- SvelteKit 2.x / Svelte 5.x
