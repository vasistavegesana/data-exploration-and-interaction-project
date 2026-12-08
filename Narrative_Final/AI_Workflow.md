# AI-integrated workflow, verification and reflection

## Workflow used on this project

| Stage | AI contribution | Check and revision |
| --- | --- | --- |
| Establish scope | ChatGPT explained the Canvas brief, walkthrough requirements and two track options. | We selected the AI-Integrated Track. The story builds on the earlier Video Game Sales Explorer and reuses its dataset. |
| Compare available story directions | The workspace supports both platform histories and regional genre comparisons. ChatGPT compared genre shares by region and release window and selected the regional comparison as the focus. | A CSV audit established the local row count, missing years and leading genres before headline drafting. The narrative uses three features: region, genre, and release period. |
| Design and implement | ChatGPT helped interpret the §3.2 case study, storyboarded four steps, drafted the chart annotations, and wrote code using Python, HTML, CSS and JavaScript. | The initial exploration computed float aggregates. The final build uses integer hundredths of a million copies and an explicit denominator for each region and window. The first draft used a consistent bar width scale, then ticks were added to show that scale directly. |
| Verify analysis | ChatGPT used independent SQLite aggregations through `verify_story.py`. | All 180 region-by-period-by-genre totals, the row counts, each overall leader, Japan’s four era leaders, and the rise in its Action share matched the source data. |
| Verify presentation and interactions | ChatGPT exercised the built interface in Chrome and generated the walkthrough from captured story states and the original screenshot. | The browser harness checked the step order, progress navigation, Back and restart, chart counts, exploration controls, chart updates and details. A narrow-window check initially failed at focus timing; an isolated rerun passed. The video uses disclosed macOS synthetic narration, which can be replaced with a student-recorded walkthrough. |

A repeat of this workflow could start with a new question, calculate candidate patterns from the data, use the LLM to propose and implement a narrative, then compare generated claims with an independent calculation before testing the artifact with a browser.

## Evidence from the run

- Input has 16,539 rows. The story includes the 16,287 title–platform records dated 1980–2016. The fallback filters and main charts use a common denominator definition.
- Overall Action shares are 19.9% in North America and 21.5% in Europe, where Action leads. Role-Playing makes up 27.3% of Japan’s sales and leads each of the four Japan windows. Its all-years share is 7.5% in North America and 7.8% in Europe.
- Japan’s Action share increased from 5.9% in 1980–1999 to 27.6% in 2012–2016. Japan’s Role-Playing share in the final window is 33.5%. These are genre shares among recorded games grouped by their release dates.
- The 40% chart maximum exceeds all shares for the combinations available in the explorer. Visual meaning is carried by the genre and value labels alongside color.

## Reflection on the observed AI-assisted work

The assistant, ChatGPT, helped connect the Canvas requirements, the earlier code, and a narrative case study quickly. Once the chapter layout was in place, it could reuse the same chart grammar and data pipeline while changing the question at each step. The independent verifier was especially useful because the model drafted both prose and the original aggregation, and plausible wording alone could not confirm the numbers.

The assistant still had to inspect the actual course dataset. A published dataset description and the local copy can differ, and a model can turn an association into an unsupported causal explanation. This workflow states the denominators, limits the date range, and describes recorded sales by release cohort. The browser check also exposed a focus timing issue on one run that a source review alone would have missed. The student can add their own reflection after reviewing the work and trying the explorer.

We selected the track and worked with ChatGPT. ChatGPT supported narrative design, implementation, verification and partial walkthrough preparation. The walkthrough uses our voices and we worked through putting the actual slides of the walkthrough together for the finished form.
