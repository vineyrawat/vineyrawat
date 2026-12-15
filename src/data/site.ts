// All page copy lives here so it can be edited without touching markup.
// Values in [BRACKETS] are placeholders. Anything still holding one is hidden on the page.

export const isPlaceholder = (value: string) => /\[[^\]]*\]/.test(value);

export const site = {
  name: "Vinay Rawat",
  domain: "vinay-rawat.dev",
  email: "vinay@vinay-rawat.dev",
  github: "https://github.com/vineyrawat",
  linkedin: "https://linkedin.com/in/vineyrawat",
  // Leave empty to hide the "Book a 20-min call" button.
  bookingUrl: "",
  startingPrice: "[YOUR STARTING PRICE]",
  gaTrackingId: "G-51HSCQVPZT",
};

export const services = [
  {
    title: "AI agents & automation",
    body: "Assistants and workflows connected to your data, CRM and ERP.",
  },
  {
    title: "AI insights & pipelines",
    body: "I complement your current stack and build AI-enabled insights and pipelines for your business.",
  },
  {
    title: "Full-stack web apps",
    body: "React and Node.js products from prototype to production.",
  },
];

type Step = { title: string; body: string };
export const paths: { label: string; steps: [Step, Step, Step] }[] = [
  {
    label: "From spreadsheets",
    steps: [
      { title: "Excel & spreadsheets", body: "Copy-paste, broken formulas, five versions of the truth." },
      { title: "A real business tool", body: "A simple app built around how your team already works." },
      { title: "Automations & forecasts", body: "Routine work runs itself. Demand and cash-flow forecasts arrive on schedule." },
    ],
  },
  {
    label: "From legacy point tools",
    steps: [
      { title: "Legacy point tools", body: "Separate apps for billing, stock and sales that don't talk to each other." },
      { title: "One connected pipeline", body: "Your tools are linked and the data is cleaned into one place." },
      { title: "Automations & forecasts", body: "Hand-offs between tools run themselves, and forecasts use all your data." },
    ],
  },
  {
    label: "From your current stack",
    steps: [
      { title: "The stack you already use", body: "CRM, ERP, accounting: keep what works." },
      { title: "AI pipelines on top", body: "No rip-and-replace. AI reads, cleans and enriches the data you have." },
      { title: "Insights & forecasts", body: "Dashboards, alerts and forecasts for your niche." },
    ],
  },
];

export const comparison = [
  { label: "Price", agency: "[AGENCY PRICE] plus retainers", me: "[YOUR PRICE], fixed scope" },
  { label: "Who you talk to", agency: "An account manager", me: "The engineer writing your code" },
  { label: "Speed", agency: "Weeks of briefs and handoffs", me: "AI-assisted, short cycles" },
  { label: "After launch", agency: "Every change billed again", me: "Automations that feed your forecasts" },
];

export const projects = [
  {
    name: "saas_theme",
    tags: "frappe · css",
    body: "A modern SaaS desk for Frappe v16 with a dual sidebar.",
    href: "https://github.com/vineyrawat/saas_theme",
  },
  {
    name: "auto-commit",
    tags: "deno · ts",
    body: "AI-written Conventional Commits, with any LLM provider.",
    href: "https://github.com/vineyrawat/auto-commit",
  },
  {
    name: "QuickBid",
    tags: "chrome · ai",
    body: "Drafts Upwork and Freelancer bids from the brief.",
    href: "https://github.com/vineyrawat/quickbid",
  },
  {
    name: "Convogen",
    tags: "flutter · gemini",
    body: "A mobile AI chat assistant on the Gemini APIs.",
    href: "https://github.com/vineyrawat/convogen",
  },
];

export const experience = [
  { year: "2026", role: "Principal Engineer", company: "EntriesOne" },
  { year: "2024", role: "Principal Engineer", company: "Entries.AI" },
  { year: "2023", role: "Senior Software Engineer", company: "Extension Technologies" },
  { year: "2021", role: "Full Stack Developer", company: "Extension Technologies" },
  { year: "2021", role: "Web Developer", company: "Freelance" },
];

// The Writing section is hidden until at least one post is listed.
export const posts: { title: string; date: string; href: string }[] = [];

// Meeting slots, in IST (UTC+05:30). Not working hours.
// `start`/`end` are one example week's slot in UTC, used to show the visitor's local time;
// `lastDayStart` is the start of the slot on the last day of the range.
export const callHours = [
  {
    days: "Mon – Fri",
    label: "10:00 PM – 12:00 AM IST",
    start: "2026-12-14T16:30:00Z",
    end: "2026-12-14T18:30:00Z",
    lastDayStart: "2026-12-18T16:30:00Z",
  },
  {
    days: "Saturday",
    label: "10:00 AM – 6:00 PM IST",
    start: "2026-12-19T04:30:00Z",
    end: "2026-12-19T12:30:00Z",
    lastDayStart: "2026-12-19T04:30:00Z",
  },
];
