/* ===== EDIT YOUR CONTENT HERE ===== */

// Flipping roles in the hero headline ("a ...")
const ROLES = [
  'Macro Trader',
  'Macro Researcher',
  'Terminal Builder',
  'UI/UX Designer',
];

// Simulated collaborator comments on the portrait: [x 0-1, y 0-1, text]
const COMMENTS = [
  [0.12, 0.10, 'Is CPI out today?'],
  [0.78, 0.86, 'Long USD/JPY?'],
  [0.50, 0.06, 'Watching the 10Y yield'],
  [0.50, 0.30, 'Gold looks bid'],
];

// Selected works: one featured project. Screenshots live in /images (array order = layout order).
const PROJECT = {
  title: 'Nocturne Financial Terminal',
  meta: 'Co-built terminal · Live market data',
  text: 'A browser-based terminal for following macro in one place: gold against the Treasury yield curve, word-by-word FOMC redlines, a consensus-versus-actual economic calendar and live commodity feeds.',
  url: 'https://nocturnefinancialterminal.ai.studio/',
  tags: ['HTML · CSS · JavaScript', 'Live data feeds', 'Gemini Vision', 'AI command bar'],
  // [image file, caption, alt text, width / height]
  shots: [
    ['images/terminal-overview.jpeg', 'Gold against the 2-year yield: a lead-lag radar flags when XAU/USD lags a Treasury move, beside a word-by-word FOMC redline.', 'Nocturne terminal overview', 1.814, 'The command deck'],
    ['images/terminal-annotated-1.jpeg', 'Lead-lag indicators, key US macro events, real-time FOMC sentiment and the live news feed.', 'Annotated Nocturne walkthrough, part one', 1.813, 'Lead-lag & Fed redlines'],
    ['images/terminal-annotated-2.jpeg', 'The economic calendar x-ray, labor cross-check alerts and the keyword sentiment radar.', 'Annotated Nocturne walkthrough, part two', 1.339, 'Calendar x-ray & sentiment'],
    ['images/terminal-commodity-desk.jpeg', 'Live vessel departures, camera-based vehicle counts and weather radar, turned into market signals.', 'Nocturne commodity and shipping desk', 1.99, 'Commodity desk']
  ],
};

// Services: [title, description, pill text, art class, optional media]
// media = { img: "images/file.jpeg", pos: "x% y%" }  or  { video: "videos/file.mp4", poster: "images/file.jpeg", pos: "x% y%" }
// pos = which part of the picture stays visible when the card crops it. A video plays only while the card is hovered.
const SERVICES = [
  ['Macro Research', 'Top-down analysis of Fed policy cycles, central bank liquidity and US Treasury yields.', 'Fed \u00b7 Liquidity \u00b7 Yields', 'a5', { img: 'images/macro-research-desk.jpeg', pos: '40% 50%' }],
  ['Multi-Asset Trading', 'Macro views applied to currencies like USD/JPY, commodities like gold and digital assets.', 'FX \u00b7 Gold \u00b7 Crypto', 'a6', { img: 'images/trade-journal.jpeg', pos: '0% 10%' }],
  ['Financial Dashboards', 'HTML, CSS and JavaScript terminals wired to live REST APIs for market and economic data.', 'Live data \u00b7 APIs', 'a7', { img: 'images/terminal-commodity-desk.jpeg', pos: '20% 50%' }],
  ['UI/UX & Content', 'Figma and Framer interfaces plus clear economic content, carousels and captions.', 'Figma \u00b7 Content', 'a2', { video: 'videos/ui-ux-demo.mp4', poster: 'images/ui-ux-demo-poster.jpeg', pos: '50% 50%' }],
];

// Process steps: [label, title, description, art class]
const PROCESS = [
  ['01 / RESEARCH', 'Read the macro regime first', 'Fed policy, central bank liquidity and Treasury yields set the backdrop before any single asset.', 'a8', { img: 'images/macro-regime.jpeg', pos: '45% 88%' }],
  ['02 / DATA', 'Track the prints that move capital', 'CPI, Non-Farm Payrolls and JOLTS broken into sub-components and compared with expectations.', 'a4', { img: 'images/economic-calendar.jpeg', pos: '0% 0%' }],
  ['03 / TRADE', 'Express the view across assets', 'Views applied directly to USD/JPY, gold and digital assets.', 'a2', { img: 'images/metatrader.jpeg', pos: '25% 25%' }],
  ['04 / PUBLISH', 'Share it and keep building the tools', 'Breakdowns on FOMCInsights and @fedanduseconomy, powered by my own terminal.', 'a9', { img: 'images/x-posts.jpeg', pos: '50% 62%' }],
];

// Journal: [meta, title, description, art class]
const JOURNAL = [
  ['Macro \u00b7 @fedanduseconomy', 'Reading CPI, NFP and JOLTS in plain English', 'How I turn dense US economic prints into something a financial education audience can use.', 'a10', 'https://instagram.com/fedanduseconomy', { img: 'images/journal-prints.svg', pos: 'center' }],
  ['Policy \u00b7 FOMCInsights', 'What an FOMC decision really tells markets', 'Rates, guidance and liquidity: where global capital may move next.', 'a11', '', { img: 'images/journal-fomc.svg', pos: 'center' }],
  ['Build \u00b7 Terminal', 'Building a research terminal around live data', 'Why I engineer my own tools instead of switching between ten tabs.', 'a12', '', { img: 'images/journal-terminal.svg', pos: 'center' }],
];

// Contact buttons open the visitor's mail app with this draft. Keys match data-mail="..." in index.html.
const CONTACT = {
  email: 'aafiurrahman531@gmail.com',
  subjects: {
    project: ['New project enquiry', 'Hi Aafi,\n\nI would like to discuss a project.\n\nWhat I need:\n\nTimeline:\n\nThanks,'],
    resume: ['Resume request', 'Hi Aafi,\n\nCould you share your latest resume?\n\nThanks,'],
    hello: ['Hello Aafi', 'Hi Aafi,\n\nI found your portfolio and wanted to get in touch.\n\nThanks,'],
  },
};

// Resume section: the two resume pages are shown as images (click to enlarge).
// Replace images/resume-1.jpeg and resume-2.jpeg when you update your resume.
const RESUME = {
  title: 'A closer look at my experience',
  pages: ['images/resume-1.jpeg', 'images/resume-2.jpeg'],
};
