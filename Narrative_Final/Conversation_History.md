# AI conversation and project decisions

**Project:** One Industry, Different Bestsellers  
**Track:** AI-Integrated  
**Students:** Vasista Vegesana, Krish Thakre

This is a condensed record of the project conversation. Our questions and the assistant’s replies are relatively paraphrased here for readability and conciseness. The development notes summarize the work that followed the student’s decision to use the AI-Integrated Track.

## Understanding the assignment

| What we asked | How ChatGPT responded |
| --- | --- |
| What does the final project ask me to do first? | We decided the start with an earlier visualization project; the final would connect two or three features in a story for a general audience. |
| How does the presentation section, along with our video, connect to the final project? | ChatGPT checked the separate Canvas instructions. It explained that the video should show the earlier explorer, then walk through the final story and its design. It suggested preserving a screenshot of the earlier version for the opening. |
| What is the main deliverable I’m supposed to make? | ChatGPT described a guided tour with an overview, a few steps that explain the evidence, and a simple way for readers to explore. It illustrated the idea with a bike-share example before any project dataset was chosen. |
| We end up choosing the AI-Integrated Track and help me complete the project. | Upon us sharing the selection of that track, ChatGPT suggested building the story around the earlier Video Game Sales Explorer and comparing genres across regions and release periods. |

## From the earlier explorer to the final story

These notes summarize the design guidance and checks that followed the track decision.

1. **Build on the earlier explorer.** The earlier team explorer let readers filter a sample, select records, and compare projections with the underlying features. Keeping the same dataset and including a screenshot made the transition to the new story easier to see.
2. **Find a question the data can answer.** The earlier project offered several directions, including platform history and regional differences. We worked with ChatGPT, which compared genre shares by region and release period, then chose a question for general readers: did the same kinds of games sell best in North America, Europe, and Japan?
3. **Decide how to compare markets.** Because the regions have different sales totals, ChatGPT used the share of each region’s recorded sales. Each denominator includes all 12 genres in the same region and release period. The story uses release-year groups, so the time views describe when games came out.
4. **Check the claim before writing the headline.** ChatGPT found that Action led recorded sales in North America and Europe, while Role-Playing led in Japan. It checked the pattern across four release periods before making that comparison part of the story.
5. **Choose the story’s structure.** ChatGPT used Segel and Heer’s Budget Forecasts case study for the persistent layout and progress navigation. The four steps introduce regional leaders, compare Action and Role-Playing, examine Japan across eras, then let readers choose a genre and period.
6. **Match the interface to those steps.** The charts keep a common 0–40% scale. Color and direct labels identify the two main genres, and bar details show the sales amounts behind the shares. The final explorer opens on Role-Playing in 2012–2016 and suggests trying Shooter.
7. **Verify the implementation.** We worked with ChatGPT and independently recalculated all 180 displayed-data aggregates in SQLite and compared them with the values embedded in the story. ChatGPT also ran browser checks for navigation, filter changes, and bar details. The story’s source, independent verifier, and data are included in the submission package.
8. **Prepare the presentation.** We drafted the script and started the video with the appropriate earlier dashboard, then showing the four story steps as well as a change to the explorer controls.

## Reviewing the deliverables

| What we asked | How ChatGPT responded |
| --- | --- |
| Are there issues opening consistently in VS Code? | ChatGPT also opened the project folder and selected the main story file, `index.html`. |
| What files do I need to continue on to submit? | ChatGPT identified the project ZIP and the video MP4 as the two files for the separate Canvas assignments, and pointed out the separate Q&A sign-up. |

We chose the AI-Integrated Track. ChatGPT helped interpret the assignment, shape the story, implement and test the visualization, and prepare the walkthrough. The earlier explorer is credited to its original team. See [AI_Workflow.md](AI_Workflow.md) for the verification results and reflection.
