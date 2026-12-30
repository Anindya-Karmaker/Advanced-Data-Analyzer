# Advanced Data Analyzer (ADA) v3.6.1

<p align="center"><img src="logo.png" alt="Advanced Data Analyzer logo" width="110"></p>

**ADA (Advanced Data Analyzer)** is a free, browser-based tool for scientific statistics and publication-ready graphs. Enter or paste your data into a table, pick an analysis, and get the results and a styled graph with significance brackets instantly. No installation, no account, and your data never leave your computer.

**🔗 Live tool:** https://anindya-karmaker.github.io/Advanced-Data-Analyzer/

> **🔒 Privacy at a glance**
> - **Your data never leaves your computer.** Everything you enter, import or open is processed only in your browser. Nothing is uploaded, sold or shared.
> - **Internet connection:** needed when the page opens (to download the program libraries) and the first time in a session you import an Excel file or read a table from a picture. After that, calculations work offline.
> - **Visitor counter:** one, optional, without cookies, used **only to count new and returning visitors**. It loads only after you accept the privacy notice, can be switched off at any time, and is never loaded when your browser sends a Global Privacy Control signal. Details: [Privacy](#-privacy).
> - **Commercial use** needs written permission from the developer, Anindya Karmaker ([anindyakarmaker1996@gmail.com](mailto:anindyakarmaker1996@gmail.com)).

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25439543.svg)](https://doi.org/10.5281/zenodo.25439543)

![Main window: a column table with one-way ANOVA, Tukey brackets and the live graph](screenshots/01-main-column-anova.png)

## 🧬 Overview

Advanced Data Analyzer started as a MALDI-TOF and chromatography helper and has grown into a general scientific graphing and statistics package for everyday lab work. Version 3.0 is a complete rebuild around **data tables**: every table knows what kind of data it holds, offers only the analyses that make sense for it, and draws a matching graph that updates live while you type.

The interface follows the [Advanced Chromatogram Analyzer](https://anindya-karmaker.github.io/Advanced_chromatogram_analyzer/): the work area on the left, a tabbed control panel on the right (Data · Analyze · Graph · Annotate · Export), light and dark mode, tooltips on the controls and drag-and-drop import.

## 📸 Screenshots

All pictures show version 3.6. The data are made up.

### New in v3.6

| | |
|---|---|
| ![Example gallery](screenshots/29-example-gallery.png) **🖼 Example gallery** with 24 ready-made graphs | ![Export dialog](screenshots/31-export-dialog.png) **⬇ Export**: file name, format and dpi in one place |
| ![Breakout pie](screenshots/37-breakout-pies.png) **Breakout pies**: small slices as a pie of their own | ![Donut charts](screenshots/33-donut-charts.png) **Donut charts** of a Parts of whole table |
| ![Edit a slice](screenshots/40-edit-a-slice.png) **✏️ Edit labels on a donut**: click a slice to change its colour, pattern, outline and labels | ![Pattern fills](screenshots/38-pattern-fills.png) **Pattern fills**: stripes, crosshatch, lines, grid or dots for each group |
| ![Grayscale with white](screenshots/39-grayscale-with-white.png) **Grayscale with white**: solid black and white bars for print | ![Bubble plot](screenshots/30-bubble-plot-kegg.png) **Bubble plot** of KEGG terms: gene ratio, gene count and adjusted P |
| ![Nested table](screenshots/32-nested-table.png) **Nested table** with a nested one-way ANOVA | ![Horizontal bars](screenshots/34-horizontal-bars.png) **Horizontal bars** with brackets |
| ![Histogram](screenshots/36-histogram.png) **Histogram** with normal curves | ![Confidence bands](screenshots/35-confidence-bands.png) **95% confidence bands** on Kaplan–Meier curves |

### Tables, graphs and tools

| | |
|---|---|
| ![Full results](screenshots/02-results.png) **Full results** with ANOVA table, multiple comparisons, CIs and plain-language warnings | ![Scatter dot plot](screenshots/03-scatter-dots-brackets.png) **Scatter dot plot** with exact P values on the brackets |
| ![Dose-response](screenshots/04-xy-dose-response-fit.png) **XY table**: 4-parameter dose-response fit with EC50 | ![Grouped](screenshots/05-grouped-two-way-anova.png) **Grouped table**: two-way ANOVA |
| ![Survival](screenshots/06-survival-kaplan-meier.png) **Survival**: Kaplan–Meier curves and log-rank test | ![Contingency, dark mode](screenshots/09-dark-mode-contingency.png) **Contingency** table (Fisher's exact test), dark mode |
| ![Volcano plot](screenshots/23-volcano-plot.png) **Volcano plot** with adjustable cut-offs and named hits | ![Multi-panel figure](screenshots/16-multi-panel-figure.png) **🧩 Multi-panel figure** with panels labelled A, B, C |
| ![Figure in print size](screenshots/25-print-size-figure.png) **Figure in print size**: panels in line, with a drawing on a gel picture | ![Stacked bars](screenshots/17-stacked-bars-error-points.png) **Stacked bars** with error bars and individual values per segment |
| ![XY bar chart](screenshots/12-xy-text-labels-bar-chart.png) **XY bar chart**: text X values (cell lines) switch to bars with replicate points and SD | ![Multiple Y axes](screenshots/19-multiple-y-axes.png) **Y1 and Y2 axes** with the Y axes settings |
| ![Movable titles](screenshots/22-movable-titles-four-axes.png) **Four Y axes**, and a title being dragged with its alignment guide | ![Ticks and breaks](screenshots/26-ticks-and-breaks.png) **Broken axis** and the tick settings |
| ![Drawing tools](screenshots/24-drawing-tools.png) **Drawing tools**, a callout, the identity line and a ±10% band | ![Edit any label](screenshots/27-edit-any-label.png) **✏️ Edit labels**: a callout with its text, font, shape and arrow settings |
| ![Annotate settings](screenshots/28-annotate-settings.png) **Annotate tab** with the same settings for every label | ![Label editor](screenshots/14-label-editor.png) **Label editor**: sub- and superscripts (also stacked), symbols, size, colour and position |
| ![Click to style](screenshots/15-click-to-style.png) **Click a data set** on the graph to change its colour, shape and size | ![Formulas](screenshots/18-formulas-calculate.png) **ƒx Formulas** in the table and the Calculate dialog |
| ![Mean SD N entry](screenshots/13-mean-sd-n-entry.png) **Mean, SD and N entry** and the data set right-click menu | ![Data from image](screenshots/10-data-from-image.png) **📷 Data from image**: a chromatogram traced from a figure |
| ![Import skip rows](screenshots/21-import-skip-rows.png) **Import** with description rows skipped | ![Dark graph](screenshots/20-dark-mode-graph.png) **Dark mode** includes the graph (here a violin plot) |
| ![Which test should I use](screenshots/07-which-test-wizard.png) **🧭 Which test should I use?** | ![Guided tour](screenshots/08-guided-tour.png) **🎓 Guided tour** in 22 short steps |
| ![Privacy notice](screenshots/11-privacy-notice.png) **🔒 Privacy notice** shown before first use |  |

## 🚀 Key Features

### Fixed in v3.6.1

- **📂 Open project** and the file button of **📥 Import file** did nothing while no table was open, because the hidden file input was switched off. They work again.
- **Sessions saved by version 2** (`analysis_session_….json`) open with *Open project*. Files drawn on one graph become one XY table, with their colours, line styles, axes, titles, labels, error bars and trend lines. Columns that were not plotted are kept in a table of their own. Smoothing, background correction, peak marks and hand-made brackets are not carried over; a note under the graph says so.

### What's new in v3.6

- **⬇ Export**: one button above the graph. It asks for the **file name**, the **format** and the **dpi**, and shows the size on paper and in pixels. **TIFF** (RGB, LZW, with dpi) and **EPS** (vector, with real text) are new, besides PNG, JPEG, SVG, PDF and PowerPoint.
- **🖼 Example gallery**: 24 ready-made graphs with sample data. Pick one and replace the values with your own.
- **Pie and donut charts**: a new *Parts of whole* table with shares, Wilson 95% confidence intervals and a chi-square goodness-of-fit test (equal shares or your own, e.g. 9:3:3:1). Contingency tables can be drawn as one pie or donut per row. **Breakout pies** open small slices as a pie of their own, up to three in a row, every pie has its own size in percent, and labels can be moved by hand together with their lines.
- **Lines: width and colour**: outlines, curves, error bars, point outlines, axes and pie lines each have their own width and colour, for the whole graph or for one data set. All of it can also be changed by clicking the graph in *Edit labels* mode, including single pie slices.
- **Grayscale with white**: the Grayscale colour scheme now includes white, with black outlines and dashed lines for white series. Set *Fill opacity* to 1 for solid black and white bars.
- **Pattern fills**: stripes, crosshatch, horizontal and vertical lines, grid and dots for bars, stacked bars, histograms, box plots, areas, pies and donuts. Spacing, line width and colours can be set, and patterns can be mixed with solid fills. They are kept in PNG, SVG, TIFF, EPS and PowerPoint files.
- **Edit labels reaches everything on the graph**: titles above pies, the text inside donuts, each pie label, the colour bar, the key for bubble sizes, group names above a heat map, names on a volcano plot, cut-off lines, curves and axis lines can be clicked and changed.
- **Bubble plots**: a new *Bubble* table with size and colour as extra variables, made for KEGG and GO enrichment. Tables from clusterProfiler are recognised on import, and ratios such as `12/150` are read as numbers. The same table draws **horizontal bars coloured by P value** for enrichment scores.
- **Horizontal graphs**: bars, stacked bars, dots, box and violin plots can run from left to right, with brackets, value labels and reference lines.
- **95% confidence bands** for straight lines and fitted curves (also 95% prediction bands), and for **Kaplan–Meier curves** (log–log Greenwood), which are also listed in the results.
- **Histograms**: bin width and start, number, percent, fraction or density, cumulative, bars or lines, a normal curve, and a frequency table in the results.
- **Nested tables**: animals, dishes or experiments with repeated measurements each. Nested t test and nested one-way ANOVA with post tests (mixed model when the numbers are unequal), drawn as a SuperPlot.

**Fixed in v3.6:** Fisher's exact test on very large counts and a logarithmic axis with an extreme value froze the page. The visitor counter was often missing because its service failed; another service is used now. The top point and error-bar cap of the tallest stacked bar were cut off.

### What's new in v3.5

- **Commas in numbers**: `1,234` is read as 1.234 (decimal comma). A note appears when the meaning is not clear, and a setting switches to thousands separators.
- **Left-out cells are named**: entries such as `15.5 mg` or `<LOD` are listed in the results and under the graph.
- **Exact Spearman P values** for up to 10 pairs.
- **Curve fits that mean nothing are called ambiguous**, with the parameters named. A new XY table uses a straight line until the data determine a dose–response curve.
- **Connected points and the fitted curve** can be shown at the same time.
- **Axes meet at zero**: graphs that start at zero have 0,0 exactly in the corner where the axes meet. A checkbox in the Graph tab, on by default, turns this off.
- **Legend**: left, right, top, bottom or inside, in the Graph tab and in the legend editor. Choosing a place also works after the legend was edited or moved by hand, and a moved legend stays where you drop it.
- **X label angle**: type any angle from -90 to 90.
- **Logarithmic Y axis** applies to all Y axes, and each axis can be switched back to linear in its own settings.
- **PowerPoint export matches the graph**: filled areas, heatmaps and their colour bars, exact dash lengths, arrows, underlined, struck-through and mixed text, and lines cut at the axis limits. With a print size, the slide has that size.

### What's new in v3.4

- **✏️ Edit labels reaches everything**: point at any part of the graph and it lights up with its name, click to edit it, drag to move it. This now includes text labels, callouts and their arrows, drawings, bracket lines, reference lines and bands, values on bars, category names and the legend.
- **Labels and callouts**: text, font, size, colour, angle, opacity, and a shape around the text (rectangle, rounded box or ellipse) with its own fill and outline. Callouts also have a choice of arrow tips, arrow size, line width and arrow colour.
- **Drawings**: the shape can be changed afterwards, with arrow size, fill and opacity.
- **Brackets**: each one can have its own text, size, font, colour and line width. Brackets you added yourself can be edited and deleted on the graph.
- **Live editor**: changes show on the graph while you type. Apply, or a click outside the editor, keeps them; Cancel or Esc puts everything back; Undo takes the whole edit back in one step.
- **Annotate tab**: the same settings for every label, callout, line and drawing, and a style for the next text you add. The list of comparisons, which was not visible in v3.3, is back, with an edit button for each bracket.

### What's new in v3.3

- **Axis ticks you control**: exact and uneven tick values (`-20, -10, 0, 10, 30`), your own text at a tick (`1000 = 1k`, `100 = 100%`), minor ticks, thousands separators, fixed decimals, text before or after the number, and log axes in base 10, 2 or e with labels as powers.
- **Broken axes**: `20 to 80` leaves out a part of the X or Y axis, with bars and lines cut at the break.
- **Drawing tools** in the Annotate tab: arrows, double arrows, lines, rectangles, rounded boxes, ellipses and text. Draw with the mouse, then move, resize, restyle or delete. Everything is saved in projects and figure sessions.
- **Reference lines and bands**: horizontal, vertical and diagonal lines (y = x), and shaded ranges such as ±10%, with a name on the line or in the legend.
- **Callouts**: click a point to label it with an arrow. New labels avoid the data and each other.
- **Each data set its own way**: points, line, both, or steps, chosen per data set. Empty cells leave a gap, repeated category names can stay apart, and column tables have a cumulative distribution graph.
- **Legends and categories**: legend below the graph or in any corner, columns, title, border and your own entries; category order, wrapped long names, and values written on the bars.
- **Print size**: a graph or figure in mm with text in points and a set dpi, for example 58 × 45 mm at 7.5 pt. PNG, JPEG, SVG and PDF files carry that exact size.
- **Figures**: neighbouring panels line up, X and Y ranges can be shared, and picture panels (gels, photos) can be cropped and drawn on.
- **Command line**: [`cli/`](cli/README.md) draws a spec or a saved project to SVG, PNG, JPEG or PDF without a browser.
- **Clear messages**: settings that cannot be used are listed with the reason and a suggestion instead of being ignored.
- **Symbols** in any title or label: `\mu`, `\alpha`, `\pm`, `log_{10}`, `10^{3}`.

### What's new in v3.2

- **Movable titles**: in ✏️ Edit labels mode, drag the X axis title, any of the Y axis titles or the graph title. Pink guides appear when a title lines up with the plot or with another label, and it snaps into place. Exact positions can be typed in the label editor, and **Reset label positions** puts everything back. Moved titles are kept in projects, figure sessions, multi-panel figures and all exports.
- **Four Y axes in one click**: **Y1–Y4** in the toolbar opens the axis settings; choose 1, 2, 3 or 4 axes and the data sets are spread over them. Axis titles start with the data set name, and the axes are spaced so that their numbers do not overlap.
- **Volcano plots**: a new Volcano table for fold changes and P values. Columns are recognised from their titles, the cut-offs are adjustable, the best hits are named on the graph, names can be dragged, and clicking a point names it. MA plot and P value histogram included.
- **Large comparisons from a Grouped table**: volcano plot, MA plot, heatmap (z scores, clustering) and PCA of the samples, with a row-by-row comparison (Welch or unpaired t test, Benjamini–Hochberg adjusted P values).
- **Long tables**: tables with thousands of rows scroll and edit smoothly.
- **Safer saving**: an edit made just before closing the page is kept, Ctrl/⌘+S works while a cell is being typed in, there is a warning when a project is too large for auto-save, and opening a project offers a way back to the previous one.

### What's new in v3.1
- **Formulas in the table**: type `=SUM(B1:B8)`, `=AVERAGE(…)`, `=MEDIAN(…)`, `=STDEV(…)`, `=SQRT(B2)`, `=B2*C2`, `=B2/C2`, `=B2-C2`, `=B2^2`, `=LOG10(B2)` and more in any cell, like a spreadsheet. **ƒx Calculate…** adds a sum, mean, median, SD, SEM, min, max or count under (or beside) the selection, or a new column such as A + B, A − B, A × B, A ÷ B, √A, A² or log(A).
- **Hide rows or columns from the graph**: right-click a row number or a column header (or click 👁 in the data set list). Hidden values stay in the table, so formulas can still use them, but the graph and the analysis leave them out.
- **Up to four Y axes (Y1–Y4)**: right-click the Y axis on the graph, or a data set header, to add an axis (the first one becomes Y1) and choose which data set goes on which axis. Each axis has its own title, side, range and log scale, and the Analyze tab lets you analyse all data sets or only those on one axis.
- **🧲 Snap** button next to Figure: on, a dragged significance label stays centred on its bracket and moves the bracket up or down; off, the label goes wherever you drop it.
- **Point styling**: in ✏️ Edit labels, click a single point (or drag a box around several) to change its colour, shape and size. Click the grid to open every grid option.
- **Grid lines**: major and minor line thickness, colour and line type (solid, dot, dash, long dash…) and the number of minor divisions.
- **Graph size**: type a width and height (pixels) on the Graph tab and the graph on screen updates at once; exports use the same size.
- **Export to PowerPoint** with editable shapes: bars, points, lines, error bars, brackets and text become native PowerPoint shapes and text boxes (also for multi-panel figures).
- **Dark mode** now darkens the graph too; downloaded images and PowerPoint files stay on a white background.
- **Import**: skip description rows or columns at the start of a file (detected automatically, shown crossed out in the preview).
- **Curve fits**: the fitted values (A, B, Top, Bottom, LogEC50…) appear under the curve type on the Graph tab and next to each parameter in the constraint table; constraints carry over when you switch to a model with the same parameter. A straight line through the origin is now drawn from X = 0.
- **More chart types for XY tables**: bar chart (mean ± error with individual points), stacked bars, area chart and step line, besides the XY graph. Type text in the X column (A, B, C or sample names) and the graph switches to a bar chart automatically.
- **Replicates made easy**: right-click a data set header to add or remove replicate columns or set their number. As soon as there are replicates, error bars show the SD (change it to SEM, 95% CI or range at any time).
- **Enter Mean, SD and N or Mean, SEM and N** instead of raw values (Data → Data format, or the header right-click menu), for example from a paper. Bars, error bars, t tests, ANOVA, curve fits and Pearson correlation are computed exactly from the summaries; tests that need raw values say so.
- **Stacked bars** (XY and Grouped tables) show error bars and individual values for every segment.
- **Label editor** (✏️ Edit labels, then click a title, axis title, legend entry, group name or label): bold, italic, underline, strike-through, subscript, superscript, **both at once (stacked, X<sub>a</sub><sup>2</sup>)**, line breaks, a symbol menu (Greek letters, units, maths, arrows), font size and colour, with a live preview. Typing shortcuts work in any label: `X_{a}^{2}`, `cm^-1`, `Ca^2+`.
- **Click-to-style graphs**: in Edit labels mode click a bar, line or point to change that data set's colour, fill opacity, line width and style, point size and shape; click an axis for tick label size, tick spacing, range, log scale and grid lines (width and colour); click an empty part of the graph for font, palette, legend and frame.
- **🧩 Multi-panel figures**: put graphs from several tables (or from other saved project files) into one figure: 2×1, 1×2, 2×2, 2×3, 3×3, one big panel with two or three small ones, 2 + 2 + 1 or a custom grid with adjustable row and column sizes. Label the panels A, B, C / a, b, c / 1, 2, 3 / (A) / i, ii, iii and export PNG, JPEG (up to 4×) or SVG, or copy to the clipboard.
- **📷 Data from image**: get numbers out of a picture (a figure in a paper, an instrument screenshot or a slide). Drop, browse or just paste a screenshot (Ctrl/⌘+V).
  - **Line graphs and spectra**: traces the curve by its colour (follows the line, or takes peak tops for stick spectra and chromatograms). Optional baseline correction: minimum, linear, rolling minimum, iterative polynomial or asymmetric least squares.
  - **Points and bars**: finds scatter markers or bar tops automatically; click to add or remove points.
  - **Tables**: reads a picture of a table with text recognition (runs in your browser), lets you correct any cell, then imports it like a CSV file.
  - Axis calibration with two reference ticks per axis (linear or logarithmic), automatic plot-area detection and a magnifier for precise clicks.
- **Curve fitting**: new models (straight line through the origin, logarithmic, power, 5PL asymmetric dose–response for log or concentration X, one-phase association), grouped by type. Choose the curve type right on the Graph tab; the fitted curve now appears whatever analysis is selected, and a note explains when a fit fails.
- **Simpler graph types**: options that duplicated the *Show individual points* / *Connect points* switches were merged (for example one "XY graph" type and one "Bar graph"). Box plots have a *Whiskers* option (Tukey or min–max). Older projects are converted automatically.
- **Privacy notice** on first use, a visitor counter that loads only after you accept (and never when your browser sends a Global Privacy Control signal), and a *Privacy & cookies* page where you can turn the counter off or delete everything the app stored.

### What's new in v3.0
A complete rebuild around data tables, with live graphs, a much larger statistics engine, automatic significance brackets, a guided tour and a test chooser for new users. Session files saved with v2.x cannot be opened in v3.0; re-import the original CSV or Excel data instead.

### Made for first-time users
- **🎓 Guided tour**: a 19-step walkthrough of the whole workflow, from entering data to exporting the graph. It starts on the first visit and can be restarted at any time from the top bar or Help.
- **🧭 "Which test should I use?"**: answer a few plain-language questions (how many groups? paired? normally distributed? compare with a control?). The app recommends the right test, explains why, checks your data's normality and sets up the analysis in one click.
- **Easy deleting**: hover a group header and click the red **×**, or use the group list in the Data tab (rename, move ↑ ↓, delete 🗑). Click or drag row numbers to select whole rows, then click **Delete selected rows**. Every delete shows an **Undo** button.
- Tooltips (ⓘ) on the main controls explain what to choose, for example SD vs. SEM. Hints in an empty table show what to do next, and the Help window has a *Common questions* section.

### Kinds of data tables
| Table | Layout | Analyses |
|---|---|---|
| **Column** | One column per group | Unpaired / Welch / paired t test, Mann–Whitney, Wilcoxon, one-way ANOVA, Welch's ANOVA, repeated-measures ANOVA, Kruskal–Wallis, Friedman, descriptive statistics, normality tests, one-sample tests, Grubbs' outliers, correlation matrix |
| **XY** | X column + Y data sets with optional replicates | Nonlinear curve fitting (dose–response 3/4-parameter, IC50/EC50, Michaelis–Menten, binding, exponential, Gaussian, Boltzmann, polynomial), linear regression, correlation, area under the curve |
| **Grouped** | Rows × data sets with replicates | Two-way ANOVA (Type III SS, unequal n), simple-effect and main-effect multiple comparisons, multiple t tests with Holm–Šídák or FDR |
| **Contingency** | Groups × outcomes (counts) | Chi-square (± Yates), Fisher's exact test, relative risk, odds ratio |
| **Survival** | Time + event (1) / censored (0) | Kaplan–Meier curves, median survival, log-rank (Mantel–Cox), Gehan–Breslow–Wilcoxon, hazard ratio |
| **Nested** | Groups with sub-columns (animals, dishes) and repeated measurements in the rows | Nested t test, nested one-way ANOVA with post tests, variance between and within subgroups |
| **Parts of whole** | Names with one or more value columns | Share of the total with 95% CI, chi-square goodness of fit |
| **Bubble** | Names with columns for position, size and colour | Summary and correlations of the columns |
| **Volcano** | Names with fold change and P value | List of the rows that pass the cut-offs |

### Multiple comparisons
Tukey (Tukey–Kramer), Dunnett (exact multivariate-t, vs. control), Šídák, Holm–Šídák, Bonferroni, Fisher's LSD, Games–Howell (after Welch's ANOVA) and Dunn's test (after Kruskal–Wallis / Friedman). Results show the mean difference, 95% CI, adjusted P value and asterisk summary.

### Graphs
- Column: bar + points, scatter dot plot, bar ± error, box & whiskers (Tukey or min–max), violin, mean ± error, before–after.
- XY: XY graph (mean ± error or every replicate, connected lines, fitted curve), bar chart, stacked bars, area chart, step line; log axes; text X values become a bar chart automatically.
- Grouped: grouped bars, grouped dots, grouped boxes, stacked bars, interaction plot.
- Column tables also as histograms and cumulative distributions. Most bar, dot, box and violin graphs can be horizontal.
- Nested: SuperPlot or subgroups side by side. Parts of whole: pie, donut. Bubble: bubble plot, bars coloured by a value.
- Contingency: grouped or stacked bars (counts or percent), pie or donut charts. Survival: percent/fraction survival or percent death with censor ticks.
- Error bars: SD, SEM, 95% CI, range or IQR; mean or median.
- **Significance brackets** are drawn automatically from the multiple comparisons (asterisks, P values or both), stack without overlapping and can be hidden one by one. Add custom brackets and text labels.
- **Edit labels** mode: click any title, label or legend entry to open the label editor (sub-/superscripts, stacked scripts, symbols, size, colour), click a data set or axis to restyle it, and drag labels, bracket text or the legend.
- **🧩 Multi-panel figures** in grid or big-panel layouts with A/B/C or 1/2/3 panel labels.
- Colorblind-safe and other color schemes, per-data-set colors, point shapes, fonts, axis ranges, gridlines and frame.

### Data entry
- Replicate values or summary data (Mean, SD and N / Mean, SEM and N); right-click a data set header to change replicates or the format.
- Spreadsheet-style grid: arrow keys, Tab/Enter, Shift-select, copy/cut/paste from Excel or Google Sheets (rows and data sets are added automatically), undo/redo, right-click to insert or delete rows and columns.
- Import CSV, TSV, TXT and Excel (`.xlsx`, `.xls`, `.ods`) in wide or long (group + value) layout.
- Transform: log10, ln, reciprocal, square root, scaling, normalize to 0–100 %, X = log10(X).

### Results & export
- Full results view with plain-language verdicts and warnings (e.g. failed normality, unequal variances, small expected counts).
- Export graphs as PNG, TIFF or JPEG with the dpi of your choice, as SVG, EPS or PDF, or as PowerPoint with editable shapes, copy graphs to the clipboard, export results and data as CSV, copy results straight into Excel or Word.
- Projects with many tables are auto-saved in the browser and can be saved/opened as a single `.json` file.

## ✅ Compared with SciPy and statsmodels

The same data were analyzed in ADA v3.6 and in Python (SciPy 1.18.1, statsmodels 0.15.0, NumPy): **85 values from 29 tests and fits** on public data sets that anyone can download from [Rdatasets](https://vincentarelbundock.github.io/Rdatasets/). Test statistics, estimates and confidence limits agree to 5 or more significant digits.

| Test | Data set | Values | ADA | SciPy / statsmodels |
|---|---|---|---|---|
| Unpaired t test | PlantGrowth, ctrl vs trt2 | t, P | 2.134, 0.046851 | 2.134, 0.046851 |
| Welch's t test | ToothGrowth, OJ vs VC | t, df, P | 1.9153, 55.309, 0.060635 | 1.9153, 55.309, 0.060635 |
| Paired t test | sleep | t, P, 95% CI from, to | 4.0621, 0.0028329, 0.70011, 2.4599 | 4.0621, 0.0028329, 0.70011, 2.4599 |
| Mann–Whitney (exact) | PlantGrowth, ctrl vs trt2 | P | 0.063013 | 0.063013 |
| One-way ANOVA | PlantGrowth | F, P | 4.8461, 0.01591 | 4.8461, 0.01591 |
| Tukey | PlantGrowth | P ctrl vs trt1, P ctrl vs trt2, P trt1 vs trt2 | 0.39087, 0.198, 0.012006 | 0.39087, 0.198, 0.012006 |
| Kruskal–Wallis | PlantGrowth | H, P | 7.9882, 0.018424 | 7.9882, 0.018424 |
| Repeated-measures ANOVA | Orange | F, P | 85.86, <0.0001 | 85.86, <0.0001 |
| Two-way ANOVA | mtcars, cyl × am (unbalanced) | F row, P row, F column, P column, F interaction, P interaction | 22.321, <0.0001, 3.2484, 0.083101, 1.3832, 0.26861 | 22.321, <0.0001, 3.2484, 0.083101, 1.3832, 0.26861 |
| Pearson correlation | mtcars, wt vs mpg | r, P, 95% CI from, to | -0.86766, <0.0001, -0.93383, -0.74409 | -0.86766, <0.0001, -0.93383, -0.74409 |
| Linear regression | mtcars, mpg on wt | slope, intercept, R², P | -5.3445, 37.285, 0.75283, <0.0001 | -5.3445, 37.285, 0.75283, <0.0001 |
| 4-parameter dose–response | ryegrass | EC50, SE EC50, Hill slope (size) | 3.058, 0.18583, 2.9822 | 3.058, 0.18583, 2.9822 |
| Fisher's exact test | mtcars, am × vs | P | 0.4727 | 0.4727 |
| Log-rank | leukemia | χ², P | 3.3964, 0.065339 | 3.3964, 0.065339 |

<details>
<summary><b>Show the other tests</b></summary>

| Test | Data set | Values | ADA | SciPy / statsmodels |
|---|---|---|---|---|
| Mann–Whitney (ties) | ToothGrowth, OJ vs VC | P | 0.064491 | 0.064491 |
| Wilcoxon signed-rank (exact) | PlantGrowth, trt2 − ctrl by row | P | 0.13086 | 0.13086 |
| Shapiro–Wilk | ToothGrowth, VC | W, P | 0.96567, 0.42845 | 0.96567, 0.42845 |
| D'Agostino–Pearson | mtcars, mpg | K², P | 2.7141, 0.25741 | 2.7141, 0.25741 |
| Welch's ANOVA | PlantGrowth | F, P | 5.181, 0.017393 | 5.181, 0.017393 |
| Brown–Forsythe | PlantGrowth | F, P | 1.1192, 0.34123 | 1.1192, 0.34123 |
| Bartlett | PlantGrowth | χ², P | 2.8786, 0.2371 | 2.8786, 0.2371 |
| Dunnett | PlantGrowth | P ctrl vs trt1, P ctrl vs trt2 | 0.32269, 0.15348 | 0.32273, 0.15346 |
| Holm–Šídák | PlantGrowth | P ctrl vs trt1, P ctrl vs trt2, P trt1 vs trt2 | 0.19439, 0.16768, 0.013318 | 0.19439, 0.16768, 0.013318 |
| Bonferroni | PlantGrowth | P ctrl vs trt1, P ctrl vs trt2, P trt1 vs trt2 | 0.58316, 0.26305, 0.013378 | 0.58316, 0.26305, 0.013378 |
| Friedman | Orange | Q, P | 29.914, <0.0001 | 29.914, <0.0001 |
| Two-way ANOVA | warpbreaks (balanced) | F row, P row, F column, P column, F interaction, P interaction | 8.498, 0.00069262, 3.7653, 0.058213, 4.1891, 0.021044 | 8.498, 0.00069262, 3.7653, 0.058213, 4.1891, 0.021044 |
| Spearman correlation | mtcars, wt vs mpg (n = 32) | r, P | -0.88642, <0.0001 | -0.88642, <0.0001 |
| Spearman correlation (exact) | sleep, group 1 vs 2 (n = 10) | r | 0.78182 | 0.78182 |
| Spearman correlation (exact) | sleep, group 1 vs 2 (n = 10) | P | 0.010531 | 0.010531 |
| Michaelis–Menten fit | Puromycin, treated | Vmax, Km, SE Vmax, SE Km | 212.68, 0.064121, 6.9472, 0.0082809 | 212.68, 0.064121, 6.9472, 0.0082809 |
| Chi-square | HairEyeColor | χ², P | 138.29, <0.0001 | 138.29, <0.0001 |
| Gehan–Breslow–Wilcoxon | leukemia | χ², P | 2.7233, 0.098893 | 2.7233, 0.098893 |
| Kaplan–Meier median | leukemia | maintained, nonmaintained | 31, 23 | 31, 23 |

</details>

**Good to know**
- P values below 0.0001 are shown as "<0.0001", as in the program. For extremely small P values (below about 10⁻¹²) the two can differ in the last digits, or ADA can reach 0.
- Dunnett P values differ by up to 0.00004, because SciPy estimates them by random sampling.
- Spearman P values are exact for up to 10 pairs (checked against all 3,628,800 permutations). For more pairs ADA uses the t approximation, the default in SciPy. With few pairs that approximation is too small, so SciPy's default differs there: for n = 6 and r = 0.943 it gives 0.0048, the exact value is 0.0167.
- Two-way ANOVA uses Type III sums of squares, also when groups have different sizes.

## ⚙️ How to Use

No installation needed.

> **⚠️ Commas in numbers:** a single comma is read as a **decimal comma**, as is common in much of Europe. `12,5` means 12.5, and `1,234` means **1.234**, not 1234. If your commas separate thousands, choose **Thousands separator** under **📁 Data → Commas in numbers**, or remove them before the analysis. Numbers with only one possible meaning (`1,234,567`, `1,234.5`, `1.234,5`) are always read that way, and a note appears in the results when the meaning is not clear.
>
> **Cells that are not numbers**, such as `15.5 mg` or `<LOD`, are red in the table and left out. The results list them.

1. Open the **live tool** (link above), or download `index.html` and `logo.png` and open `index.html` in Chrome, Edge, Firefox or Safari.
2. New here? Click **🎓 Tour** for a 1-minute guided walkthrough.
3. Click **➕ New data table**, choose the table type and start from sample data or an empty table.
4. Type or paste your values. Click a column header to rename a group, or hover it and click **×** to delete it (Undo brings it back).
5. Open **∑ Analyze** and choose the test, or click **🧭 Which test should I use?** if you are unsure. Results and the graph update as you edit.
6. Style the graph in **📊 Graph**, or turn on **✏️ Edit labels** and click any part of the graph to edit it. Pick the brackets in **✳️ Annotate**, and download in **💾 Export**.
7. To combine several graphs into one figure, click **🧩 Figure** in the toolbar, choose a layout and the graph for each panel, and download it.

Press **?** in the app for keyboard shortcuts, common questions and the methods behind each test.

## 🔒 Privacy

- **Your data never leaves your computer.** Everything you enter, import or open (tables, files, pictures, results) is processed only in your browser and is never uploaded or shared.
- **Internet connection:** needed when the page opens, to download the program libraries (Plotly, jStat and PapaParse from cdnjs.cloudflare.com, or cdn.jsdelivr.net as a backup), and the first time in a session you import an Excel file (SheetJS) or read a table from a picture (text recognition, about 10 MB, from cdn.jsdelivr.net). After that, calculations keep working offline.
- **Cookies:** a third-party visitor counter (Vercount) receives your IP address, browser type, the page address and whether this is your first visit. It is used only to count new and returning visitors and sets no cookie; a note that this browser was counted is kept in local storage. It loads only after you accept the privacy notice, can be turned off at any time under *Privacy & cookies*, and is never loaded when your browser sends a Global Privacy Control or Do Not Track signal.
- **Local storage:** your work-in-progress and settings are saved in your browser on this device only. Delete them any time under *Privacy & cookies*.
- We do not sell or share personal information, and we do not use advertising or profiling cookies.

## 🛠️ Built With

- [Plotly.js](https://plotly.com/javascript/): interactive charting
- [jStat](https://jstat.github.io/): statistical distributions
- [PapaParse](https://www.papaparse.com/): CSV parsing
- [SheetJS](https://sheetjs.com/): Excel files (loaded only when needed)
- Plain HTML, CSS and JavaScript in a single file: no frameworks, no servers.

## 📄 License

Free for academic, educational and non-profit use. Redistribution and distribution of modified versions are not permitted. See [`LICENSE`](LICENSE) for the full terms.

**Commercial usage needs written permission from the developer: Anindya Karmaker ([anindyakarmaker1996@gmail.com](mailto:anindyakarmaker1996@gmail.com)).**

For inquiries or feedback, please contact the [McDonald-Nandi Lab](https://mcdonald-nandi.ech.ucdavis.edu/).

## 📚 Citation

If you use **Advanced Data Analyzer** in your research, presentations or publications, please cite it. GitHub's **"Cite this repository"** button (from [`CITATION.cff`](CITATION.cff)) gives APA and BibTeX. Every release is archived on Zenodo:

- **All versions (always resolves to the latest):** [10.5281/zenodo.25439543](https://doi.org/10.5281/zenodo.25439543)
- **Version 3.6.0:** [10.5281/zenodo.25767630](https://doi.org/10.5281/zenodo.25767630)
- **Version 3.5.0:** [10.5281/zenodo.25736619](https://doi.org/10.5281/zenodo.25736619)
- **Version 3.4.0:** [10.5281/zenodo.25728582](https://doi.org/10.5281/zenodo.25728582)
- **Version 3.3.0:** [10.5281/zenodo.25619658](https://doi.org/10.5281/zenodo.25619658)
- **Version 3.2.0:** [10.5281/zenodo.25577809](https://doi.org/10.5281/zenodo.25577809)
- **Version 3.1.0:** [10.5281/zenodo.25501531](https://doi.org/10.5281/zenodo.25501531)

Please cite the all-versions DOI together with the version number you used. It always leads to the latest release.

**APA:**
> Karmaker, A., Nandi, S., & McDonald, K. (2026). *Advanced Data Analyzer* (Version 3.6.1) [Computer software]. McDonald-Nandi Lab, University of California, Davis. Zenodo. https://doi.org/10.5281/zenodo.25439543

**BibTeX:**
```bibtex
@software{AdvancedDataAnalyzer2026,
  author       = {Karmaker, Anindya and Nandi, Somen and McDonald, Karen},
  title        = {Advanced Data Analyzer},
  version      = {3.6.1},
  year         = {2026},
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.25439543},
  url          = {https://doi.org/10.5281/zenodo.25439543},
  organization = {McDonald-Nandi Lab, University of California, Davis}
}
```

## 💰 Funding

The development of this tool was supported by the National Science Foundation Partnerships for Innovation (PFI) program under Grant No. 2016563.

## ⚠️ Disclaimer

This tool is for research purposes only. The user is solely responsible for verifying all calculations and results before use. Claude Code (Anthropic) with Claude Opus 5.5 was used to rebuild and improve the underlying code of v3.x.
