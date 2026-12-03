// The single source for the case study. Both the outline (outline.html) and the website (index.html) render from this file,
// so they always stay in sync. Anything still missing is written as TBD("what's needed") and shows up highlighted in the outline.
// Keep words short: the site is visual first — headlines, numbers, images. Screenshots go in images/ and are referenced by path.
const TBD = note => ({ tbd: note });
// who ran each workshop: shown as small avatars on the schedule rows. photo: a square headshot in images/people/
const PEOPLE = {
  me: { name: "Naheel Jawaid", company: "DoorDash / SVSD", photo: "images/people/naheel-jawaid.jpg" },
  clay1: { name: "Ian Cox", company: "Clay", photo: "images/people/ian-cox.jpg" }, clay2: { name: "Eli Miller", company: "Clay", photo: "images/people/eli-miller.jpg" },
  calum: { name: "Calum Wagner", company: "DoorDash", photo: "images/people/calum-wagner.jpg" },
};
// everyone in the room for the final crit (Sat 1:00pm row), from the 2026 NYC Guests doc: guests, then Clay + DoorDash.
// Headshots are square crops in images/people/. (McLane is left out: the doc says they might not make it.)
const GUESTS = [
  { name: "Barron Webster", company: "Anthropic", photo: "images/people/barron-webster.jpg" },
  { name: "Rich Arnold", company: "OpenAI", photo: "images/people/rich-arnold.jpg" },
  { name: "Bryan Tran", company: "OpenAI", photo: "images/people/bryan-tran.jpg" },
  { name: "Aman Mathur", company: "Replit", photo: "images/people/aman-mathur.jpg" },
  { name: "Keeyen Yao", company: "Simile AI", photo: "images/people/keeyen-yao.jpg" },
  { name: "Barton Smith", company: "Handheld Projects", photo: "images/people/barton-smith.jpg" },
  { name: "Joseph Zhang", company: "Cognition", photo: "images/people/joseph-zhang.jpg" },
  { name: "Dan Moreno", company: "Instagram", photo: "images/people/dan-moreno.jpg" },
  { name: "Jeff Smith", company: "Fieldwork", photo: "images/people/jeff-smith.jpg" },
  { name: "Nathan Ulrich", company: "Cosmos", photo: "images/people/nathan-ulrich.jpg" },
  { name: "Gabriel Valdivia", company: "Valdivia Works", photo: "images/people/gabriel-valdivia.jpg" },
  { name: "Austin Valleskey", company: "Coinbase", photo: "images/people/austin-valleskey.jpg" },
  { name: "Maxim Leyzerovich", company: "Flora AI", photo: "images/people/maxim-leyzerovich.jpg" },
  { name: "Rocky Shah", company: "Robinhood", photo: "images/people/rocky-shah.jpg" },
  { name: "Melike Turgut", company: "Shopify Design Studio", photo: "images/people/melike-turgut.jpg" },
  { name: "Pavan Garidipuri", company: "Ramp", photo: "images/people/pavan-garidipuri.jpg" },
  { name: "Michael Lo", company: "Instrument", photo: "images/people/michael-lo.jpg" },
  { name: "Hammad Jawaid", company: "Reddit", photo: "images/people/hammad-jawaid.jpg" },
  { name: "Joshua Wolk", company: "Google", photo: "images/people/joshua-wolk.jpg" },
  { name: "Johanna Pendley", company: "Clay", photo: "images/people/johanna-pendley.jpg" },
  { name: "Ian Cox", company: "Clay", photo: "images/people/ian-cox.jpg" },
  { name: "Mark Johnson", company: "Clay", photo: "images/people/mark-johnson.jpg" },
  { name: "Eli Miller", company: "Clay", photo: "images/people/eli-miller.jpg" },
  { name: "Nefaur Khandker", company: "Clay", photo: "images/people/nefaur-khandker.jpg" },
  { name: "Tise Alatise", company: "Clay", photo: "images/people/tise-alatise.jpg" },
  { name: "Jessica Yang", company: "DoorDash", photo: "images/people/jessica-yang.jpg" },
];

window.CASE = {
  title: "The Search for Top Young Design Talent",
  kicker: "Competition recap · Fall 2026",
  tldr: "A national design competition for students, ending in NYC with DoorDash and Clay.",

  // 1 · Hero: the big numbers
  stats: [
    { n: "736", label: "Students entered", icon: "people" },
    { n: "545", label: "Portfolios collected", icon: "folder" },
    { n: "28", label: "Evergreen videos", icon: "play" },
    { n: "105", label: "Schools", icon: "school" },
  ],

  // 2 · The national round
  national: {
    teams: "320",
    topSchools: ["UC Berkeley", "UW", "Waterloo", "USC", "Georgia Tech", "UPenn", "Simon Fraser", "SCAD", "CMU", "CCA",
      "UBC", "Cornell", "Pratt", "NYU", "ArtCenter", "Stanford", "Michigan", "Parsons", "RISD", "Duke"],
    brief: { line: TBD("The brief in under 10 words"), link: "https://docs.google.com/document/d/1XenRcZqCIXONBVA8C0iGLkI4luA8Qmf4DmZA5gF3mmc/edit?usp=sharing" },
    showcase: [   // strongest submissions: an image + a name, linked
      { title: TBD("Project"), image: null, link: null },
      { title: TBD("Project"), image: null, link: null },
      { title: TBD("Project"), image: null, link: null },
      { title: TBD("Project"), image: null, link: null },
    ],
    sessions: [
      { date: "Oct 16", title: "Opening ceremony", length: TBD("length"), link: "https://drive.google.com/file/d/1wMBo-vRFy7IPaot60g6RfP5NVWClWtPt/view" },
      { date: "Oct 17", title: "Beginner workshop", length: TBD("length"), link: "https://drive.google.com/file/d/1P0BgB3Hp5LtN-blKgpukJSYKEqR1ndF1/view?usp=sharing" },
      { date: "Oct 18", title: "Advanced workshop", length: TBD("length"), link: "https://drive.google.com/file/d/1K5z6YGjib5n1uBCK6-4TWo3o_jmUCxgm/view?usp=sharing" },
    ],
    library: { n: "20", label: "Lessons", note: "~3 hrs" },
    officeHours: { hours: TBD("hours"), students: TBD("students") },
    judging: { hours: TBD("hours"), judges: TBD("judges") },
  },

  // 3 · NYC finalist weekend: one photo-led tile per day
  weekend: {
    dates: "Nov 6–8",
    days: [
      { day: "Fri", title: "DoorDash HQ", sub: "Lunch + workshops", photo: null },
      { day: "Sat", title: "Live crit at Clay", sub: "Finalists present", photo: null },
      { day: "Sun", title: "Reflection", sub: "Looking back", photo: null },
    ],
    designers: { doordash: [TBD("DoorDash designers")], clay: [TBD("Clay designers")] },
  },

  // 4 · The final crit
  crit: {
    presentations: [
      { place: "Winner", team: "Team 3", project: "Interactive Storytelling Tool", yt: "FcaPWXJ2EXw", len: "29:42", thumb: "images/thumbs/team-3.jpg" },
      { place: "Runner-up", team: "Team 5", project: "Reading For Groups", yt: "tI_5bHrdE-0", len: "30:08", thumb: "images/thumbs/team-5.jpg" },
      { place: "Finalist", team: "Team 1", project: "Predictable Prototyping Tools", yt: "JQA1dkyRAS8", len: "27:25", thumb: "images/thumbs/team-1.jpg" },
      { place: "Finalist", team: "Team 2", project: "Personal Color Tool", yt: "YBwFFNZbugQ", len: "29:30", thumb: "images/thumbs/team-2.jpg" },
      { place: "Finalist", team: "Team 4", project: "Documenting Your Design Work", yt: "G-U_4DMzh1Y", len: "32:08", thumb: "images/thumbs/team-4.jpg" },
    ],
    feedbackShots: [TBD("Screenshot of guest feedback"), TBD("Screenshot of guest feedback"), TBD("Screenshot of guest feedback")],
  },

  // 5 · Top talent
  talent: {
    finalists: [   // photo + name + school
      { name: TBD("Name"), school: TBD("School"), photo: null },
      { name: TBD("Name"), school: TBD("School"), photo: null },
      { name: TBD("Name"), school: TBD("School"), photo: null },
      { name: TBD("Name"), school: TBD("School"), photo: null },
    ],
    pool: [        // the wider pool: scannable rows
      { name: TBD("Name"), school: TBD("School"), year: TBD("'27"), looking: TBD("Intern / FT"), link: null },
      { name: TBD("Name"), school: TBD("School"), year: TBD("'26"), looking: TBD("Intern / FT"), link: null },
      { name: TBD("Name"), school: TBD("School"), year: TBD("'27"), looking: TBD("Intern / FT"), link: null },
    ],
  },

  // 6 · Where DoorDash & Clay showed up: true = a check, a short string = a note
  sponsors: {
    touchpoints: ["Brief", "Workshops", "Office hours", "NYC weekend", "Crit", "Videos"],
    rows: [
      { name: "DoorDash", marks: [TBD("?"), TBD("?"), TBD("?"), "Host", TBD("?"), TBD("?")], outcome: TBD("1 concrete outcome, e.g. 6 designers · 12 hrs") },
      { name: "Clay", marks: [TBD("?"), TBD("?"), TBD("?"), "Host", true, TBD("?")], outcome: TBD("1 concrete outcome") },
    ],
  },

  // 7 · What people said: screenshots of real messages/posts (with permission), laid out as a wall
  shots: [TBD("Finalist screenshot"), TBD("Guest designer screenshot"), TBD("DoorDash screenshot"), TBD("Clay screenshot"), TBD("Finalist screenshot")],

  // ───────────── v6 structure (the current iteration) ─────────────
  // One headline about how the collaboration did, not the competition's name.
  headline: "How DoorDash & Clay reached the next generation of designers",

  // 1 · Reach: breadth (buzz across schools) and depth (lives changed)
  reach: {
    stats: [
      { n: "736", label: "Students entered", icon: "people" },
      { n: "2.5 hrs", label: "Evergreen content published", icon: "play" },
      { n: "74", label: "Top portfolios collected", icon: "folder" },
    ],
    buzz: [TBD("Buzz screenshot (post, story, DM)"), TBD("Buzz screenshot")],
    depth: [TBD("Screenshot: a life changed"), TBD("Screenshot: a life changed")],
  },

  // 2 · The national round: snapshots up top, stats below
  round: {
    snapshots: ["images/photos/nat-1.jpg", "images/photos/nat-2.jpg", TBD("A submission")],
    sessions: [
      { title: "Opening ceremony + AI prototyping workshop", length: "3 hrs", link: "https://drive.google.com/file/d/1wMBo-vRFy7IPaot60g6RfP5NVWClWtPt/view" },
      { title: "Beginner workshop", length: "2.5 hrs", /* estimated from file size vs the 3-hr opening; confirm */ link: "https://drive.google.com/file/d/1P0BgB3Hp5LtN-blKgpukJSYKEqR1ndF1/view?usp=sharing" },
      { title: "Advanced workshop", length: "1.5 hrs", /* estimated from file size vs the 3-hr opening; confirm */ link: "https://drive.google.com/file/d/1K5z6YGjib5n1uBCK6-4TWo3o_jmUCxgm/view?usp=sharing" },
    ],
    projects: { n: "320", link: "https://svsdschool.github.io/competition/gallery/" },
    // shown on the module bar, left to right
    hours: [{ n: "7 hrs", label: "of workshops" }, { n: "24 hrs", label: "of office hours" }, { n: "14 hrs", label: "of judging" }], // 7 + 24 + 14 = the 45 hr total
    total: [{ n: "45 hrs", label: "of programming" }], // the module bar shows one total, like the NYC days
  },

  // 3 · The NYC finals: two days, each collapsed until opened, then the five presentations
  finals: {
    dates: "Nov 6–7",
    days: [
      { day: "Fri", date: "Nov 6", title: "Workshops + Bonding",
        hours: [{ n: "9 hrs", label: "of programming" }],
        photos: ["images/photos/sel-04.jpg", "images/photos/sel-06.jpg", "images/photos/sel-09.jpg", "images/photos/sel-13.jpg", "images/photos/sel-02.jpg", "images/photos/sel-10.jpg", "images/photos/sel-11.jpg", "images/photos/sel-16.jpg"], // your picks (sel-*); the first two are the row thumbnails
        // major moments only, from the Finalist Weekend Master Schedule
        schedule: [
          { time: "2:00pm", item: "Lunch and show-and-tell" },
          { time: "2:40pm", item: "Clay workshop", by: [PEOPLE.clay1, PEOPLE.clay2] },
          { time: "3:20pm", item: "DoorDash workshop", by: [PEOPLE.me, PEOPLE.calum] },
          { time: "4:00pm", item: "Get-to-know-each-other activity" },
          { time: "7:00pm", item: "Group dinner" },
          { time: "9:30pm", item: "Group outing (magic show)" },
        ],
        workshops: ["images/photos/fri-ws-1.jpg", "images/photos/fri-ws-2.jpg", "images/photos/fri-ws-3.jpg"] },
      { day: "Sat", date: "Nov 7", title: "Final Crit + Reflection",
        hours: [{ n: "10 hrs", label: "of programming" }],
        photos: ["images/photos/sel-24.jpg", "images/photos/sel-29.jpg", "images/photos/sel-32.jpg", "images/photos/sel-26.jpg", "images/photos/sel-18.jpg", "images/photos/sel-19.jpg", "images/photos/sel-31.jpg", "images/photos/sel-23.jpg", "images/photos/sel-27.jpg", "images/photos/sel-34.jpg", "images/photos/sel-36.jpg", "images/photos/sel-38.jpg"], // your picks (sel-*); the first two are the row thumbnails
        schedule: [
          { time: "1:00pm", item: "Mingle with designers", by: GUESTS },
          { time: "1:45pm", item: "Presentations and final crit" },
          { time: "7:00pm", item: "Group dinner" },
          { time: "10:30pm", item: "Group outing (game show)" },
        ],
        companies: ["Clay", "DoorDash", TBD("Other companies in the room")] },
    ],
  },

  // ───────────── v7: structured by impact ─────────────
  // 1 · What we did: one picture, the three logos, a short write-up
  intro: {
    subhead: "We created a national design competition and flew the best teams out to NYC.",
    photo: "images/photos/hero.jpg",   // the whole group, Sat night,
    album: "https://photos.app.goo.gl/wwfRxPizd6fMZKiC7",   // full Google Photos gallery
    photos: ["images/photos/sel-01.jpg", "images/photos/sel-03.jpg", "images/photos/sel-05.jpg", "images/photos/sel-07.jpg", "images/photos/sel-08.jpg", "images/photos/sel-12.jpg", "images/photos/sel-14.jpg", "images/photos/sel-15.jpg", "images/photos/sel-17.jpg", "images/photos/sel-20.jpg", "images/photos/sel-22.jpg", "images/photos/sel-25.jpg", "images/photos/sel-28.jpg", "images/photos/sel-21.jpg", "images/photos/sel-30.jpg", "images/photos/sel-33.jpg", "images/photos/sel-35.jpg", "images/photos/sel-37.jpg", "images/photos/sel-39.jpg", "images/photos/sel-40.jpg"],   // intro photo box: your picks, Fri → Sat in order (the rest are in the schedule rows)
    logos: "images/logos.png",
    // one string per paragraph; <em> marks emphasis
    text: [
      "This fall we collaborated with <a href=\"https://www.svsd.school\" target=\"_blank\" rel=\"noopener\">Silicon Valley School of Design</a> to run <em>the largest</em> national design competition, with 736 students (the next biggest had 675) from 105 schools.",
      "We flew the top 5 teams out to NYC for a weekend of workshops, bonding, and a final live crit of their projects.",
      "In the process, we created evergreen recruiting assets & built bonds with top students.",
    ],
  },

  // 2 · Evergreen content
  evergreen: {
    headline: "2.5 hours of timeless content",
    // write-up: one entry per paragraph. A paragraph is a string, or a list of strings and
    // { cat, list } groups (tooltip on hover) or a { more, groups } toggle that opens an inline list.
    text: [
      "College students crave an understanding of how top senior designers approach product decisions.",
      "This content simply does not exist on college campuses.",
      ["We brought together the ",
        { more: "best designers in NYC", groups: [
          { cat: "AI Labs", list: ["OpenAI", "Anthropic"] },
          { cat: "Top Startups", list: ["Cosmos", "Cognition", "Simile AI", "Ramp", "Replit", "Flora AI"] },
          { cat: "Big Tech", list: ["Instagram", "Google", "Shopify Design Studio", "Coinbase"] },
          { cat: "Design Founders", list: ["Fieldworks", "Handheld Projects", "Valdivia Works"] },
          { cat: "Sponsors", list: ["DoorDash", "Clay"] },
        ] },
        " to share in-depth product feedback on the top projects from the competition, and filmed it to create an evergreen recruiting asset."],
    ],
    hours: "2.5 hrs", videos: "28",
    // the row shows the five finalist presentations (crit.presentations)
  },

  // 3 · Bonds with top talent
  bonds: {
    headline: "Engaging top design talent",
    // the funnel: shown as three boxes stepping down in height, then a card linking to the spreadsheet
    stats: [
      { n: "736", label: "Entered" },
      { n: "74", label: "Top portfolios", link: "https://docs.google.com/spreadsheets/d/1H7CD98YeZZeotu2DOD2p3IXIc6dbKcIiSlx7tXjCFAo/edit?usp=sharing" }, // the top-portfolios sheet
      { n: "15", label: "Flown to NYC", key: "nyc" },
    ],
    // testimonial screenshots, in ranked order (from "Comments for Site"; Frame 4 last)
    // the highlighted line from each screenshot (same order as quotes), plus an outcome tag where the message says one
    pulls: [
      { q: "WE GOT IN!!! We wouldn't have done this without the contest.", tag: "Got into YC" },
      { q: "I will forever be grateful for that. I experienced incredible growth." },
      { q: "I feel like the challenge was a catalyst for this.", tag: "Landed a startup role" },
      { q: "It takes a piece of yourself to commit that much. That really is the part that changes lives." },
      { q: "Just got the offer!! I appreciate all your mentorship.", tag: "Got the offer" },
      { q: "A much clearer sense of what product design can be, and a whole new perspective on it." },
      { q: "I've probably learned more this entire weekend than in the entirety of my degree." },
      { q: "Thank you for taking the time to put this together. It's genuinely been so fun." },
      { q: "You went above and beyond for us." },
      { q: "The best crit session I've ever had :)" },
      { q: "Definitely made some lasting friendships and memories this weekend!" },
      { q: "It's rare to hear such rich feedback and get to sit in a room of industry designers." },
    ],
    quotes: Array.from({ length: 12 }, (_, i) => `images/quotes/q${String(i + 1).padStart(2, "0")}.png?v=3`),
  },

  // 4 · Snapshots of what we did, then one module per stage
  snapshots: [TBD("Snapshot"), TBD("Snapshot"), TBD("Snapshot"), TBD("Snapshot"), TBD("Snapshot")],
  nationalSchedule: [
    { time: "Oct 14", item: "Brief released" },
    // session: links the row to its recording in round.sessions (shown as a play pill)
    { time: "Oct 16", item: "Opening ceremony + AI prototyping workshop", session: 0, by: [PEOPLE.me] },
    { time: "Oct 17", item: "Beginner workshop", session: 1, by: [PEOPLE.me] },
    { time: "Oct 18", item: "Advanced workshop", session: 2, by: [PEOPLE.me] },
    { time: "Oct 21", item: "Submissions due" },
    { time: "Oct 22–26", item: "Judging", cta: { label: "See all projects", url: "https://svsdschool.github.io/competition/gallery/" } },
  ],

  // End · every relevant link, tucked behind one button
  links: [
    { label: "Competition site", url: "https://svsdschool.github.io/competition/" },
    { label: "The brief", url: "https://docs.google.com/document/d/1XenRcZqCIXONBVA8C0iGLkI4luA8Qmf4DmZA5gF3mmc/edit?usp=sharing" },
    { label: "Opening ceremony + AI prototyping workshop", url: "https://drive.google.com/file/d/1wMBo-vRFy7IPaot60g6RfP5NVWClWtPt/view" },
    { label: "Beginner workshop", url: "https://drive.google.com/file/d/1P0BgB3Hp5LtN-blKgpukJSYKEqR1ndF1/view?usp=sharing" },
    { label: "Advanced workshop", url: "https://drive.google.com/file/d/1K5z6YGjib5n1uBCK6-4TWo3o_jmUCxgm/view?usp=sharing" },
    { label: "All submitted projects", url: "https://svsdschool.github.io/competition/gallery/" },
    { label: "Top portfolios", url: "https://docs.google.com/spreadsheets/d/1H7CD98YeZZeotu2DOD2p3IXIc6dbKcIiSlx7tXjCFAo/edit?usp=sharing" },
  ],
};
