/* News & updates for /news, newest first.
 * To add an update, put a new entry at the top. `date` is "YYYY-MM".
 * `stat` (optional) puts a big number on the card. HEADLINE_STATS are the counters in the page header.
 * `href` (optional) links the card to a page on the site. */

export type NewsTag = "Award" | "Program" | "Role" | "Accepted" | "Fellowship" | "Course";

export type NewsEntry = {
  date: string;
  tag: NewsTag;
  title: string;
  body?: string;
  stat?: { value: number; suffix?: string; label: string };
  href?: string;
  linkLabel?: string;
};

export const NEWS_TAGS: Record<NewsTag, { color: string; shape: "star" | "triangle" | "square" | "half" | "bars" | "circle" }> = {
  Award:      { color: "#E63329", shape: "star" },
  Program:    { color: "#FBBF24", shape: "triangle" },
  Role:       { color: "#3B6CF6", shape: "square" },
  Accepted:   { color: "#38BDF8", shape: "half" },
  Fellowship: { color: "#F0EDE6", shape: "bars" },
  Course:     { color: "#A3E635", shape: "circle" },
};

export const NEWS: NewsEntry[] = [
  {
    date: "2026-06",
    tag: "Award",
    title: "CS377U: Best Generative Research Award & Best Project in Class",
    body: "Speak.io, the AI language-learning app where I led UX research and front-end (React Native, TypeScript, Expo), was recognized for the strongest generative research process and named one of the top projects in a triple tie, judged by an industry panel.",
    href: "/experience/app-development/speakio",
    linkLabel: "Read the Speak.io case study",
  },
  {
    date: "2026-05",
    tag: "Program",
    title: "Led a Stanford Peru admissions webinar",
    body: "For prospective international undergraduate and graduate students, with a 99% post-event satisfaction rating.",
    stat: { value: 500, suffix: "+", label: "registrations" },
  },
  {
    date: "2026-05",
    tag: "Accepted",
    title: "Accepted to three CodePath courses",
    body: "WEB102, AI Dev 101 and Cybersecurity.",
    stat: { value: 3, label: "CodePath courses" },
  },
  {
    date: "2026-05",
    tag: "Program",
    title: "Selected for the Hack the Hood AI Summer Program and Breakthrough Tech",
  },
  {
    date: "2026-04",
    tag: "Role",
    title: "Joined Stanford's Department of Psychology as Quality Assurance Specialist",
  },
  {
    date: "2026-04",
    tag: "Course",
    title: "Completed CodePath WEB101",
  },
  {
    date: "2026-03",
    tag: "Accepted",
    title: "Deferred acceptance to the ITS 2026 Global Policy Fellowship",
  },
  {
    date: "2026-03",
    tag: "Program",
    title: "Accepted to and completed the ASPIRE AI Integrated Leadership Program",
  },
  {
    date: "2026-02",
    tag: "Fellowship",
    title: "Accepted to the MWire Labs Fellowship and the TechForward Fellowship",
    body: "Building an MVP for minoritized and low-resource language communities in rural India and Africa.",
    stat: { value: 2, label: "fellowships" },
  },
];

export const HEADLINE_STATS: { value: number; suffix?: string; label: string }[] = [
  { value: 500, suffix: "+", label: "webinar registrations" },
  { value: 99, suffix: "%", label: "post-event satisfaction" },
  { value: 3, label: "CodePath courses" },
  { value: 2, label: "fellowships" },
];
