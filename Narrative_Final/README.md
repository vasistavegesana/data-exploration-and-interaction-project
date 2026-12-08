# One industry, different bestsellers

ITCS 5123 · Final Project: Narrative Data Story · AI-Integrated Track  

Download [index.html](index.html) and open it in a browser. The story runs locally with its data embedded and no network dependency. The four steps move from a comparison of regional genre leaders, to the Action–Role-Playing gap, to a time comparison within Japan, to a reader-controlled explorer. Use the step navigation, or Back and Next. Point to, focus or click a bar for its sales and regional denominator.

## Earlier work and design

This story extends the [earlier Video Game Sales Data & Projection explorer](../DR_Exploration/Interactive_Explorer.html). It uses the same dataset and computes genre shares for the eligible records.

The story extends the earlier Video Game Sales Data & Projection explorer by Anderson Zhu, Krish Thakre, and Vasista Vegesana. The earlier linked views supported open-ended exploration. This version uses the same local CSV but computes genre shares on all eligible records. The package includes a screenshot of the earlier explorer. The audience is the general public, including people with no familiarity with projections or market research.

The genre is a slideshow of annotated charts. The narrative structure is martini glass, with a guided argument followed by flexible controls. The layout and progress navigation adapt the Budget Forecasts case study in Segel and Heer §3.2. The two-panel arrangement, chapter controls and shared scale give visual continuity. Takeaway-first headlines, stable colors and bar labels highlight each comparison. Exact amounts are available on interaction, and the last step starts with a meaningful default before asking readers to try a new selection.

## Files and reproduction

- `index.html` is the ready-to-open story.
- `build_story.py` aggregates the local CSV and embeds the results and application code in the HTML.
- `story.template.html` and `story.js` are the interface and rendering sources.
- `vgsales.csv` is the input copied from the earlier project.
- `verify_story.py` independently aggregates the input using SQLite. It compares totals to the data embedded in the built HTML.
- `AI_Workflow.md` describes the tested workflow, checks and reflection.

Run these commands from the extracted folder using Python 3:

```sh
python3 build_story.py
python3 verify_story.py
```

The dataset has 16,539 input rows. The 1980–2016 cohort contains 16,287 of them. The build excludes 249 missing years and three 2017 records to retain the earlier project's 2016 cutoff. Percentages compare sales mix among the 12 genres separately within North America, Europe and Japan. The periods describe release cohorts rather than calendar years of sales. Shares describe recorded sales in this snapshot and do not measure demand or establish a cause. Windows have unequal lengths and were chosen as descriptive comparisons.

## References

- Segel, E., and Heer, J. (2010). *Narrative Visualization: Telling Stories with Data*. IEEE Transactions on Visualization and Computer Graphics, 16(6), 1139–1148. [Paper](https://vis.stanford.edu/files/2010-Narrative-InfoVis.pdf).
- GregorUT. *Video Game Sales*. Kaggle dataset from VGChartz. [Dataset](https://www.kaggle.com/datasets/gregorut/videogamesales).
- ITCS 4123/5123. *Final project — Narrative Data Story*. [Assignment](https://instructure.charlotte.edu/courses/270336/assignments/3067197).
