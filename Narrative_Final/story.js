"use strict";

const data = JSON.parse(document.getElementById("dataset").textContent);
const byId = id => document.getElementById(id);
const baseline = "1980–2016";
const regions = Object.keys(data.periods[baseline].regions);
const periods = Object.keys(data.periods);
const percent = value => value.toFixed(1) + "%";
const fmt = new Intl.NumberFormat("en-US", {maximumFractionDigits: 2});

function measure(region, period, genre) {
    const sales = data.periods[period].regions[region];
    const total = Object.values(sales).reduce((sum, value) => sum + value, 0);
    return {genre, share: sales[genre] / total * 100, units: sales[genre] / 100, total: total / 100};
}

function leader(region, period) {
    const sales = data.periods[period].regions[region];
    return Object.entries(sales).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0];
}

const rpg = "Role-Playing";
const action = "Action";
const japanRpg = percent(measure("Japan", baseline, rpg).share);
const americaRpg = percent(measure("North America", baseline, rpg).share);
const europeRpg = percent(measure("Europe", baseline, rpg).share);
const japanWins = periods.slice(1).filter(period => leader("Japan", period) === rpg).length;
const steps = [
    {
        name: "Overview", title: "Two regions share a winner. Japan has its own.",
        text: "Start with the top genre in each region. Action led in North America and Europe. Role-playing accounted for the largest share of recorded sales in Japan.",
        note: "Every bar shows a share of its own region’s sales. The scale stays at 0–40% across the story.",
        chart: "The top genre in each region", metric: "All release years · 1980–2016",
        rows: () => regions.map(region => [region, baseline, [leader(region, baseline)]])
    },
    {
        name: "Genre gap", title: "Role-playing took a bigger share in Japan.",
        text: `The same comparison looks different once both genres are shown in all three places. Role-playing made up ${japanRpg} of sales in Japan, compared with ${americaRpg} in North America and ${europeRpg} in Europe.`,
        note: "Action stays teal and role-playing stays amber. Select a bar for the reported sales behind its share.",
        chart: "Action and role-playing, side by side", metric: "All release years · 1980–2016",
        rows: () => regions.map(region => [region, baseline, [action, rpg]])
    },
    {
        name: "Across eras", title: `Role-playing led in Japan across all ${japanWins} eras.`,
        text: "From the earliest release window through 2016, role-playing led Japan’s recorded sales in every period shown. Action’s share rose and was closest in the last period.",
        note: "These are groups of games by release year. The windows have different lengths and describe sales mix within each window.",
        chart: "Japan across four release eras", metric: "Two genres · ranked against all 12 in each era",
        rows: () => periods.slice(1).map(period => ["Japan", period, [action, rpg], period])
    },
    {
        name: "Explore", title: "Try a different genre or era.",
        text: "Start with role-playing in 2012–2016. Then try Shooter in that same period to see how a different genre changes the regional comparison.",
        note: "The two dropdowns update the chart. Select any bar to inspect the numerator and denominator.",
        chart: "Compare one genre across regions", metric: "Share of each region’s recorded sales",
        rows: () => regions.map(region => [region, byId("period").value, [byId("genre").value]])
    }
];

function element(tag, content, className) {
    const el = document.createElement(tag);
    el.textContent = content;
    if (className) el.className = className;
    return el;
}

function renderChart() {
    const step = steps[current];
    byId("chart-title").textContent = step.chart;
    byId("metric").textContent = step.metric + " · scale 0–40%";
    const chart = byId("chart");
    chart.replaceChildren();
    const details = byId("detail");
    details.textContent = "Point to or select a bar for its recorded sales.";
    step.rows().forEach(([region, period, genres, label = region]) => {
        const group = element("div", "", "region");
        group.append(element("strong", label));
        genres.forEach(genre => {
            const value = measure(region, period, genre);
            const bar = element("button", "", "bar");
            bar.type = "button";
            bar.setAttribute("aria-label", `${region}, ${period}, ${genre}: ${percent(value.share)}`);
            const track = element("span", "", "track");
            track.setAttribute("aria-hidden", "true");
            const tone = genre === action ? " action" : genre === rpg ? " rpg" : "";
            const fill = element("span", "", "fill" + tone);
            fill.style.width = value.share / 40 * 100 + "%";
            track.append(fill);
            bar.append(element("span", genre), track, element("span", percent(value.share), "value"));
            const inspect = () => {
                details.textContent = `${region} · ${period} · ${genre}: ${fmt.format(value.units)}M of ${fmt.format(value.total)}M copies (${percent(value.share)}).`;
            };
            bar.addEventListener("pointerenter", inspect);
            bar.addEventListener("focus", inspect);
            bar.addEventListener("click", inspect);
            group.append(bar);
        });
        chart.append(group);
    });
}

function show(index) {
    current = index;
    const step = steps[index];
    byId("step").textContent = `Step ${index + 1} of ${steps.length} · ${step.name}`;
    byId("headline").textContent = step.title;
    byId("narration").textContent = step.text;
    byId("note").textContent = step.note;
    byId("controls").hidden = index !== steps.length - 1;
    [...byId("progress").children].forEach((button, id) => {
        if (id === index) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
    });
    byId("back").disabled = index === 0;
    byId("next").textContent = index === steps.length - 1 ? "Restart story ↺" : `${steps[index + 1].name} →`;
    renderChart();
}

function options(id, values, selected) {
    const select = byId(id);
    values.forEach(value => select.add(new Option(value, value)));
    select.value = selected;
    select.addEventListener("change", renderChart);
}

let current = 0;
steps.forEach((step, index) => {
    const button = element("button", "");
    button.type = "button";
    button.append(element("span", String(index + 1).padStart(2, "0")), document.createTextNode(step.name));
    button.addEventListener("click", () => show(index));
    byId("progress").append(button);
});
options("period", periods, periods.at(-1));
options("genre", data.genres, rpg);
byId("back").addEventListener("click", () => show(current - 1));
byId("next").addEventListener("click", () => show((current + 1) % steps.length));
const included = data.periods[baseline].records;
byId("coverage").textContent = `${fmt.format(included)} of ${fmt.format(data.sourceRows)} records have release years from 1980 through 2016. Rows with missing or out-of-window years are excluded.`;
show(0);
