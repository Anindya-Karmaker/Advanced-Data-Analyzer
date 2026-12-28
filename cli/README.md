# ADA from the command line

Draws ADA graphs and multi-panel figures without a browser: a file goes in, SVG, PNG, JPEG or PDF comes out. It runs the same `index.html` as the program, so the result matches what you see on screen.

## Install (once)

You need [Node.js](https://nodejs.org) 18 or newer. Keep this `cli` folder next to `index.html`, then:

```bash
cd cli
npm install
```

After that it works offline. On a Mac or Windows computer it uses the real Arial; on Linux it uses Liberation Sans, which has the same letter widths.

## Use

```bash
node ada.mjs examples/dose.json                          # only check the file
node ada.mjs examples/dose.json -o dose.pdf              # size and text come from the file
node ada.mjs examples/figure.json -o fig1.png -o fig1.svg --dpi 600
node ada.mjs project.json --graph "Column 1" -o a.pdf --width 58 --height 45 --pt 7.5 --ticks 6
node ada.mjs project.json --all figures --format png     # every graph of a saved project
```

| Option | Meaning |
|---|---|
| `-o FILE` | `.svg`, `.png`, `.jpg` or `.pdf`. Can be given more than once |
| `--graph NAME`, `--figure`, `--all DIR` | what to draw from a project with several graphs |
| `--width`, `--height`, `--unit mm\|cm\|in` | size of the picture |
| `--pt`, `--ticks` | size of the titles, and of all other text, in points |
| `--dpi` | for PNG and JPEG |
| `--transparent` | no white background (PNG and SVG) |
| `--strict` | stop with an error if the file has any problem |
| `--json` | print problems and results as JSON |

The exit code is 0 when everything was drawn, 1 when something failed, and 2 when an option is wrong. Problems name the exact place, for example:

```
Problem: series[0].draw “lines” is not possible here. Use “points”, “line”, “both”, “step”, “stepboth”. Did you mean “line”?
```

## Input

Either a project or figure session saved by the program, or a **spec**: a short JSON file written by hand or by a script. Specs can also be opened in the program with 📂 Open project, edited with the mouse and saved.

### One graph

```json
{
  "ada": 3.5, "type": "xy",
  "size": { "width": 58, "height": 45, "unit": "mm", "dpi": 600 },
  "font": { "family": "Arial", "size": 7.5, "ticks": 6 },
  "x": { "title": "Tokens", "scale": "log", "ticks": [250, 500, 1000], "labels": ["250", "500", "1k"] },
  "y": { "title": "Recovery", "min": 0, "max": 100, "suffix": "%" },
  "series": [
    { "name": "Model A", "x": [250, 500, 1000], "y": [[98, 99], [80, 84], [41, 45]], "draw": "both" },
    { "name": "Model B", "x": [250, 500, 1000], "y": [90, null, 30], "draw": "line", "dash": "dash" }
  ],
  "lines": [ { "type": "h", "at": 50, "label": "50%" } ]
}
```

- **`type`**: `xy`, `column` (one list of values per series) or `grouped` (`categories` along X, one value or one list of replicates per category).
- **`graph`**: the kind of graph. xy: `xy`, `xybar`, `xystack`, `xyarea`, `xystep`. column: `bar`, `dots`, `box`, `violin`, `beforeafter`, `ecdf`. grouped: `bars`, `gdots`, `gbox`, `stacked`, `ginter`.
- **`series`**: `name`, `x`, `y`, or `values` for column. A list inside `y` holds replicates. `null` leaves a gap. Give `sd` or `sem` (and `n`) for summary data. Style: `draw` (`points`, `line`, `both`, `step`, `stepboth`), `color`, `symbol`, `size`, `width`, `dash`, `opacity`, `axis` (1 to 4), `legend` (false hides it).
- **`x`, `y`, `y2`, `y3`, `y4`**: `title`, `min`, `max`, `scale` (`linear`, `log`, `log2`, `ln`), `ticks`, `labels`, `step`, `minor`, `format` (`plain`, `comma`, `si`, `power`, `sci`, `percent`), `decimals`, `prefix`, `suffix`, `multiply`, `break` (`[20, 80]`, or several), `breakPercent`, `grid`, `side`. For categories: `order`, `wrap`, `angle`, `repeats` (`merge` joins repeated names, `keep` keeps them apart).
- **`lines`**: `type` `h`, `v` (with `at`), `hband`, `vband` (`from`, `to`), `diag` (`slope`, `intercept`), `dband` (`percent` or `plusminus`). Also `label`, `place` (`start`, `middle`, `end`), `side`, `color`, `width`, `dash`, `opacity`, `legend`, `layer`, `size`.
- **`labels`**: `text`, `x`, `y`, `ref` (`data` or `paper`, where paper runs from 0 to 1), `anchor`, `angle`, `size`, `color`, `font`, `opacity`, and a shape around the text: `box` (`rect`, `round`, `ellipse`) with `bg` (fill), `edge` (outline colour), `edgeW` and `pad`.
- **`callouts`**: `text`, `x`, `y`, and `ax`, `ay` for the distance of the text from the point in pixels (1/96 inch). The arrow: `head` (`arrow`, `wide`, `swept`, `open`, `dot`, `square`, `none`), `headSize`, `width`, `line` (its colour). The text takes the same settings as `labels`.
- **`draw`**: `kind` (`arrow`, `darrow`, `line`, `rect`, `round`, `ellipse`), `x0`, `y0`, `x1`, `y1` from 0 to 1, or in axis values with `"ref": "data"`; `color`, `width`, `dash`, `fill`, `alpha` (of the fill), `opacity`, `head` (arrow size), `layer`.
- **`legend`**: a place (`auto`, `left`, `right`, `top`, `bottom`, `inside`, `tr`, `bl`, `br`, `none`), or a group with `place`, `x`, `y`, `columns`, `title`, `box`, `reverse`, `only`, `size`, `items` (your own entries: `text`, `kind` `line`, `marker`, `both` or `box`, `color`, `dash`, `symbol`).
- **`values`**: `true`, or a group with `pos` (`end`, `mid`, `base`, `above`), `fmt`, `dec`, `suf`, `size`, `color`.
- **Whole graph**: `title`, `errorBars` (`sd`, `sem`, `ci`, `range`, `none`), `center`, `points`, `barWidth`, `fillOpacity`, `palette` (`okabe`, `teal`, `classic`, `vivid`, `pastel`, `gray`), `frame`, `gaps`, `lineOrder` (`x` or `row`), `lineWidth`, `pointSize`, `avoidOverlap`, `analysis` and `brackets` (`true` runs the default test and draws its brackets).

Text sizes are points whenever `size` or `font` is given, and inside figures. Text can hold `\\mu`, `\\alpha`, `\\pm`, `x_{2}`, `10^{3}` (in JSON a backslash is written twice).

### A figure with panels

See [`examples/figure.json`](examples/figure.json). `panels` is a list of graphs as above, or pictures: `{ "image": "gel.png", "edges": { "t": -0.12 }, "marks": [ … ] }`. The picture path is relative to the spec. `edges` crops a share of a side, and a negative number adds white space. `marks` are drawings and `text` on the picture, from 0 to 1. For the whole figure: `rows`, `cols` or `layout`, `rowSizes`, `colSizes`, `gap` (mm), `letters` (`a`, `A`, `1`, `(a)`, `none`…), `letterSize`, `align`, `shareX`, `shareY`.
