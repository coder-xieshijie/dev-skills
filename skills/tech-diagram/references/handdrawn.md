# Hand-drawn style (`--style handdrawn`)

The rough.js sketchbook look is preserved as an opt-in style for documents or series that already use hand-drawn figures.

## Creating and rendering a hand-drawn figure

```bash
node <this-skill>/scripts/main.mjs new <figure>.html --size WxH --style handdrawn
node <this-skill>/scripts/render.mjs <figure>.html
```

`assets/diagram-handdrawn.html` is copied instead of the default rounded-editorial SVG template. `extract`, `inject`, `render.mjs` and `doc-figures.mjs` work identically on both templates. (`--skin dark` and `--skin poster` apply only to the default editorial style.)

## Rules specific to `handdrawn`

1. **Warm ivory ground `#fdfdfa`** with 9 desaturated role slots (`C.user` steel blue, `C.im` ink teal, `C.agent` brick orange, `C.subagent` caramel, `C.llm` indigo, `C.tools` moss green, `C.memory` chestnut, `C.external` ink gray, `C.error` brick red). Each node's text color equals its stroke color (`>= 4.5:1` against its pale solid fill).
2. **Rough.js strokes with solid pale fills.** `roughness: 1.6`, `bowing: 1.4`, `fillStyle: 'solid'` (hachure is used only on small legend swatches or textless decorative shapes). Every normal arrow uses warm ink `#3a3530`; `RED` dashed arrows mark denied or failed paths.
3. **Pure serif print typography.** Latin text uses `Times New Roman` (`Liberation Serif` fallback); Chinese text uses `STZhongsong` / `Songti SC` / `SimSun` / `Noto Serif SC`, ending in `serif`. `scripts/render.mjs` fails the check if any label in a `handdrawn` figure renders in a sans-serif or handwriting font.
4. **Protagonist emphasis by size and stroke weight.** The main subject's box is `1.3–1.5x` larger with `strokeWidth: 3`; decision nodes use `hexagon()`.
