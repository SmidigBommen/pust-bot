export const background = "#161322";
export const coral = "#ff775b";

export const styles = `
/* Fjellglød */
:root {
  color-scheme: dark;
  --bg: ${background};
  --panel: #242034;
  --line: #fff6ef29;
  --text: #fff6ef;
  --muted: #c6bcd2;
  --coral: ${coral};
  --gold: #ffca62;
  --lavender: #cdadff;
  --ink: #251421;
  --track: #fff6ef1f;
  --radius: 20px;
  --gap: 18px;
  --walk: #79e2b1;
  --run: var(--coral);
  --cycle: #62d9ff;
  --strength: #c4a2ff;
  --mobility: #ffcd69;
  --team-sport: #f6a8ff;
  --ski: #819eff;
  --other: #ff88b6;
  font-family: system-ui, sans-serif;
  font-synthesis: none;
}
* { box-sizing: border-box }
body { margin: 0; background: var(--bg); color: var(--text); line-height: 1.55 }
a { color: inherit; text-decoration: none }
a:hover { text-decoration: underline; text-underline-offset: 4px }
a, summary { touch-action: manipulation }
summary { cursor: pointer }
a:focus-visible, summary:focus-visible { outline: 3px solid var(--coral); outline-offset: 4px }
svg { display: block }
.icon {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  flex: none;
}
.wrap { width: min(1180px, calc(100% - 64px)); margin: auto }
.skip { position: absolute; left: 16px; top: -80px; background: var(--text); color: var(--bg); padding: 12px; z-index: 10 }
.skip:focus { top: 12px }

/* Header and panorama */
.site-header, .week-nav, .section-heading, .page-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
}
.site-header { height: 84px }
.brand, .site-nav, .nav-label, .week-label, .nav-arrows { display: flex; align-items: center; gap: 8px }
.brand-mark { width: 40px; height: 40px; color: var(--coral) }
.brand-mark path { stroke-width: 3 }
.brand-name { font-size: 34px; font-weight: 800; letter-spacing: -1.2px }
.brand-by { font-size: 10px; font-weight: 700; letter-spacing: 2px; color: var(--muted); margin-left: 9px }
.site-nav { gap: 24px; font-size: 14px; font-weight: 600 }
.site-nav a[aria-current], .error-link { color: var(--coral) }
.nav-label .icon, .nav-arrow .icon { width: 17px; height: 17px }
.intro {
  --shade: #20172f;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: clamp(220px, 21vw, 276px);
  padding: 34px 4%;
  border-radius: var(--radius);
  background:
    linear-gradient(90deg, var(--shade) 2%, transparent 50%),
    var(--shade) url("/assets/fjellglod.webp") 72% center / cover no-repeat;
}
.eyebrow {
  text-transform: uppercase;
  letter-spacing: 2.2px;
  font-size: 11px;
  font-weight: 750;
  color: var(--gold);
  margin: 0 0 12px;
}
.intro h1 {
  font-size: clamp(46px, 5.7vw, 78px);
  font-weight: 800;
  letter-spacing: -.036em;
  line-height: 1;
  margin: 0 0 16px;
}
.intro p:not(.eyebrow) { margin: 0; max-width: 40%; font-size: 15px }
.week-nav { margin: 25px 0 20px }
.week-label { gap: 14px; flex-wrap: wrap }
.week-label h2 { font-size: 22px; letter-spacing: -.9px; margin: 0 }
.week-label span { color: var(--muted); font-size: 13px }
.nav-arrow {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--panel);
  border: 1px solid var(--line);
}
.nav-arrow[aria-disabled] { opacity: .3 }
.nav-arrow[href]:hover, .archive-week:hover, .archive-week[aria-current] {
  background: #3e2a39;
  border-color: var(--coral);
  text-decoration: none;
}
.notice {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: #3e2a39;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 14px 18px;
  font-size: 13px;
  margin-bottom: 20px;
}
.notice .icon { color: var(--gold) }
.notice p { margin: 0 }

/* Weekly summary */
.dashboard { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--gap) }
.card {
  grid-column: span 6;
  background: var(--panel);
  border: 1px solid #ffffff0f;
  border-radius: var(--radius);
  padding: clamp(20px, 2vw, 28px);
  --accent: var(--coral);
}
.participation-card { grid-column: span 3; --accent: var(--lavender) }
.streak-card { grid-column: span 3; --accent: var(--gold) }
.time-card {
  --accent: var(--ink);
  --muted: var(--ink);
  --line: #25142142;
  --track: #25142130;
  background: linear-gradient(110deg, var(--coral), #ff9660);
  color: var(--ink);
}
.card-heading { display: flex; flex-direction: row-reverse; justify-content: flex-end; align-items: center; gap: 10px; margin-bottom: 14px }
.card-heading h3 { margin: 0; font-size: 12px; font-weight: 750; letter-spacing: 1.35px; text-transform: uppercase }
.card-heading .icon { color: var(--accent); stroke-width: 2 }
.big-number {
  font-weight: 750;
  font-size: clamp(44px, 4.5vw, 62px);
  letter-spacing: -.028em;
  font-variant-numeric: proportional-nums;
  line-height: 1.1;
  margin: 0;
}
.big-number small, .unit { font-weight: 500; font-size: .48em; letter-spacing: -.018em }
.unit { margin-right: 8px }
.metric-note { margin: 6px 0 22px; color: var(--muted); font-size: 13px }
.goal-track, .activity-track { background: var(--track); border-radius: 10px; overflow: hidden }
.goal-track { height: 7px; margin: 0 0 9px }
.goal-fill, .activity-fill { height: 100%; border-radius: inherit }
.goal-fill { background: var(--accent) }
.goal-meta { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 10px; color: var(--muted); font-size: 12px }
.participation-card .goal-meta strong { color: var(--text) }
.summary-line { display: flex; gap: 20px; margin: 16px 0 0; font-size: 13px; border-top: 1px solid var(--line); padding-top: 12px }
.summary-line strong { font-weight: 600 }
.streak-card .big-number { color: var(--gold) }
.pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 20px;
  color: var(--ink);
  background: var(--gold);
  font-size: 13px;
  font-weight: 700;
}
.pill .icon { width: 13px; height: 13px }
.streak-note { font-size: 13px; color: var(--muted); margin: 0 }
.streak-card .unknown { color: var(--muted); font-size: 30px; letter-spacing: 0 }

/* Activities and history */
.section-subtitle { font-size: 13px; color: var(--muted); margin: -4px 0 15px }
.activity-list { list-style: none; padding: 0; margin: 0 }
.activity-row { padding: 14px 0; border-bottom: 1px solid var(--line) }
.activity-row:last-child { border-bottom: 0; padding-bottom: 0 }
.activity-top, .chart-heading { display: flex; justify-content: space-between; align-items: center; gap: 12px; font-size: 14px; font-weight: 600 }
.activity-name { display: flex; align-items: center; gap: 10px }
.dot { width: 8px; height: 8px; border-radius: 50%; flex: none; background: var(--activity-color) }
.activity-data { text-align: right; font-size: 12px; white-space: nowrap }
.activity-data small, .chart-heading span { color: var(--muted); font-size: 12px; font-weight: 400 }
.activity-track { height: 6px; margin: 9px 0 0 18px }
.activity-fill { background: var(--activity-color) }
.type-walk_hike { --activity-color: var(--walk) }
.type-run { --activity-color: var(--run) }
.type-cycle { --activity-color: var(--cycle) }
.type-strength { --activity-color: var(--strength) }
.type-mobility { --activity-color: var(--mobility) }
.type-team_sport { --activity-color: var(--team-sport) }
.type-ski { --activity-color: var(--ski) }
.type-other { --activity-color: var(--other) }

.chart-block { --bar: var(--coral) }
.participant-chart { --bar: var(--gold) }
.chart-block + .chart-block { margin-top: 35px }
.chart-heading { margin: 0 0 12px }
.chart, .chart-labels { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 9px }
.chart { height: 145px; align-items: end; border-bottom: 1px solid var(--line) }
.chart-column { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: end; gap: 5px; min-width: 0 }
.chart-value, .chart-labels { font-size: 11px; color: var(--muted); font-variant-numeric: tabular-nums }
.chart-labels { margin-top: 6px; text-align: center }
.chart-bar {
  width: 100%;
  max-width: 44px;
  min-height: 2px;
  border-radius: 4px 4px 0 0;
  background: var(--bar);
  opacity: .5;
}
.chart-column[aria-current] .chart-bar { opacity: 1 }
.chart-column:hover .chart-bar { background: var(--text); opacity: 1 }
.chart-table { font-size: 12px; margin-top: 32px; color: var(--muted) }
.chart-table table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 11px }
.chart-table th, .chart-table td { text-align: right; padding: 7px 3px; border-bottom: 1px solid var(--line) }
.chart-table th:first-child, .chart-table td:first-child { text-align: left }
.chart-table th { font-weight: 500; color: var(--text) }
.chart-caption { font-size: 11px; margin: 18px 0 0 }

/* Archive and page states */
.archive-section { margin: 42px 0 35px }
.section-heading { align-items: baseline; margin-bottom: 17px }
.section-heading h2 { font-weight: 650; font-size: 21px; letter-spacing: -.5px; margin: 0 }
.section-heading span { font-size: 12px; color: var(--muted) }
.year-group { border-top: 1px solid var(--line) }
.year-group summary { font-size: 14px; font-weight: 600; padding: 17px 0 }
.year-group summary span { font-weight: 400; color: var(--muted); font-size: 12px; margin-left: 10px }
.archive-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-bottom: 20px }
.archive-week { display: block; padding: 15px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--panel) }
.archive-week strong { font-size: 14px; font-weight: 600 }
.week-date { display: block; font-size: 12px; color: var(--muted); margin: 2px 0 13px }
.week-stats { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 8px; font-size: 12px }
.week-stats span:last-child { color: var(--muted) }
.report-kind { display: block; font-size: 11px; color: var(--muted); margin-top: 8px }
.page-footer { align-items: flex-start; border-top: 1px solid var(--line); padding: 22px 0 30px; font-size: 12px; color: var(--muted) }
.page-footer p { margin: 0 }
.page-footer p:last-child { text-align: right }
.footer-brand { font-size: 13px; color: var(--text); font-weight: 600 }
.publication-note { font-size: 12px; color: var(--muted); margin: 19px 0 0; line-height: 1.7 }
.empty-state { padding: 55px 25px; text-align: center; background: var(--panel); border-radius: var(--radius); margin: 24px 0 40px }
.empty-state .icon { width: 34px; height: 34px; margin: 0 auto 15px; color: var(--gold) }
.empty-state h2 { font-size: 23px; font-weight: 600; margin: 0 0 8px }
.empty-state p { font-size: 14px; color: var(--muted); max-width: 460px; margin: 0 auto }
.empty-activity { color: var(--muted); font-size: 13px; padding: 35px 0 }
.error-link { display: inline-block; margin-top: 20px }

@media (max-width: 980px) {
  .brand-by { display: none }
  .intro { background-image: linear-gradient(90deg, var(--shade) 24%, transparent 64%), url("/assets/fjellglod.webp") }
  .intro h1 { font-size: 46px }
  .intro p:not(.eyebrow) { max-width: 34% }
  .card-heading { gap: 6px }
  .card-heading h3 { font-size: 10px }
  .metric-note, .goal-meta, .summary-line { font-size: 11px }
  .summary-line { gap: 12px }
  .activity-name { gap: 6px; font-size: 12px }
  .chart-value, .chart-labels { font-size: 10px }
  .chart, .chart-labels { gap: 4px }
  .archive-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) }
}
@media (max-width: 760px) {
  :root { --gap: 12px }
  .wrap { width: calc(100% - 32px) }
  .site-header { height: 70px; gap: 8px }
  .site-nav { gap: 16px; font-size: 12px }
  .brand { gap: 5px }
  .brand-name { font-size: 28px }
  .brand-mark { width: 32px; height: 32px }
  .intro {
    --scene-height: max(145px, 24vw);
    min-height: 255px;
    padding: 20px 22px var(--scene-height);
    justify-content: flex-start;
    background:
      linear-gradient(var(--shade) calc(100% - var(--scene-height)), transparent calc(100% - var(--scene-height) + 53px)),
      var(--shade) url("/assets/fjellglod.webp") 86% bottom / auto var(--scene-height) no-repeat;
  }
  .intro h1 { font-size: 40px; margin-bottom: 8px }
  .intro p:not(.eyebrow) { font-size: 13px; max-width: 100% }
  .eyebrow { font-size: 10px; margin-bottom: 6px }
  .week-nav { margin: 16px 0 }
  .week-label { gap: 3px; flex-direction: column; align-items: start }
  .week-label h2 { font-size: 18px }
  .week-label span { font-size: 11px }
  .card { padding: 17px; grid-column: span 12 }
  .participation-card, .streak-card { grid-column: span 6 }
  .card-heading h3 { letter-spacing: .8px }
  .card-heading .icon { width: 16px; height: 16px }
  .big-number { font-size: 40px }
  .time-card .big-number { font-size: 56px }
  .metric-note { margin-bottom: 16px }
  .archive-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) }
  .page-footer { flex-direction: column; gap: 10px }
  .page-footer p:last-child { text-align: left }
  .notice { font-size: 12px; padding: 12px }
  .section-heading h2 { font-size: 20px }
}
@media (max-width: 380px) {
  .wrap { width: calc(100% - 22px) }
  .card { padding: 14px 11px }
  .card-heading h3 { letter-spacing: .25px }
  .site-nav { gap: 9px }
  .week-label span { font-size: 10px }
  .time-card .big-number { font-size: 44px }
  .streak-card .unknown { font-size: 25px }
}
@media (prefers-reduced-motion: no-preference) {
  a, .chart-bar { transition: background-color .15s ease, border-color .15s ease, opacity .15s ease }
}
@media print {
  body { background: white; color: black }
  .site-header, .nav-arrows, .archive-section, .skip { display: none }
  .wrap { width: 100% }
  .card, .notice, .intro { background: white; border-color: #999; color: black }
  .dashboard { display: block }
  .card { break-inside: avoid; margin-bottom: 15px }
  .card *, .publication-note, .intro p, .page-footer { color: black !important }
  .intro { min-height: 0; padding: 10px 0 }
  .chart-bar, .goal-fill, .activity-fill { print-color-adjust: exact }
}
`;
