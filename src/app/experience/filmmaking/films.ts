/* ── Filmmaking: film data ──────────────────────────────────────────────
 * One entry per film. The index page (/experience/filmmaking) lists them;
 * each gets a detail page at /experience/filmmaking/<slug>.
 * Media lives in /public/films/<slug>/:
 *   loop.mp4 + poster.jpg   silent preview loop shown on the index card
 *   still-N.jpg             frames from the final cut
 *   outtake-N.mp4/.jpg      discarded takes / bloopers (with sound)
 *   bts-N.jpg               behind-the-scenes photos
 *   scene-N.jpg, shot-*.jpg frames from the final export for the scene map / shot list (Playback)
 * The Overthinking edit timelines and score waveforms live in editData.ts.
 * To add a film: drop its media in /public/films/<slug>/ and add an entry. */

export type Credit = { role: string; names: string[] };
export type Media = { src: string; caption: string };
/** A row of the shot list next to the frame that ended up in the film. */
export type PlannedShot = { shot: string; size: string; planned: string; frame: string; result: string };
/** One movement of the film, for the scene map: where it starts, a frame, one line. */
export type Scene = { start: string; seconds: number; title: string; frame: string; line: string };

export type Film = {
  slug: string;
  title: string;
  year: number;
  runtime: string;
  youtubeId: string;
  logline: string;        // one line for the hero and index hover
  blurb: string;          // a short paragraph for the index row
  synopsis: string;
  accent: string;         // light accent for hover states on the dark index (dark text sits on it)
  loop: string;
  poster: string;
  role: string[];         // my role on the film
  team: string;           // who I made it with
  format: string;         // shooting format, short
  tools: string;
  stats: { value: string; label: string }[];
  details: { label: string; value: string }[];
  credits: Credit[];
  approach: { title: string; body: string }[];   // three decisions that shaped the film
  dedication?: string;    // optional line shown under the credits
  shotList?: PlannedShot[];
  scenes?: Scene[];
  stills: Media[];
  outtakes: (Media & { poster: string })[];
  bts: Media[];
  btsNote: string;        // a line that introduces the behind-the-scenes photos
};

const base = (slug: string) => `/films/${slug}`;

export const FILMS: Film[] = [
  {
    slug: "overthinking",
    title: "Overthinking",
    year: 2026,
    runtime: "3 min 41 s",
    youtubeId: "BbxQi8cBGIA",
    logline: "A rehearsed moment, an elevator, and a script that slips away.",
    blurb: "A young man rides an elevator up and down, rehearsing one moment until the note he wrote it on slips from his hand. Shot in two locations; I co-directed it and cut it in DaVinci Resolve over four versions, with the sound and effects.",
    synopsis:
      "Dressed in his best suit and clutching a crumpled yellow note, a young man steps into an elevator, ready for a moment he has rehearsed a hundred times. But between the lobby and the third floor, confidence gives way to doubt. He practices every word, every glance, every smile, and none of them ever feels quite right. As the doors open and close on the moment he came for, he rides up and down, caught in a loop of his own making, never noticing that the script he has clung to all along has slipped from his hands and lies forgotten on the floor.",
    accent: "#6B9BFF",
    loop: `${base("overthinking")}/loop.mp4`,
    poster: `${base("overthinking")}/poster.jpg`,
    role: ["Co-director", "Editor", "Sound & effects"],
    team: "Colin Paul Weis (co-director, camera)",
    format: "Full HD · 23.98 fps · Sony A7 III",
    tools: "DaVinci Resolve: edit, color, sound, effects",
    stats: [
      { value: "4", label: "cuts in DaVinci Resolve, from a 4:14 assembly to the 3:41 film" },
      { value: "35", label: "shots in the final cut, down from 44" },
      { value: "2", label: "locations: one elevator and the hallway outside it" },
    ],
    details: [
      { label: "Title", value: "Overthinking" },
      { label: "Year", value: "2026" },
      { label: "Runtime", value: "3 min 41 s" },
      { label: "Country", value: "United States" },
      { label: "Produced by", value: "Arts Intensive Program, Stanford University" },
      { label: "Shooting format", value: "Digital, Full HD 1080p, 23.98 fps / color" },
      { label: "Camera", value: "Sony A7 III on tripod" },
      { label: "Post-production", value: "DaVinci Resolve (edit, color, sound, effects)" },
    ],
    credits: [
      { role: "A film by", names: ["Mathias Becerra", "Colin Paul Weis"] },
      { role: "Cast", names: ["Tania Claudia Castillo"] },
      { role: "Cinematography", names: ["Colin Paul Weis"] },
      { role: "Sound, video editing & effects", names: ["Mathias Becerra"] },
      { role: "Faculty advisors", names: ["Adam Tobin", "Claire Haughey"] },
      { role: "Music", names: ["“Slow Life” by Benjamin Lazzarus", "“Dawn of Change” by Roman Senyk (Bensound)"] },
      { role: "Special thanks", names: ["Kae Heller", "Haoyan Jiang", "Rishi Ravi", "Lionel Nielsen Humphreys", "Andrew Gio Kang", "Jorge Ramos", "Lilli Sperry Whelan"] },
    ],
    approach: [
      { title: "Two rooms, one head", body: "The whole film happens in one elevator and the hallway outside it. Keeping the space that small kept the attention on the character's head, where the real story is." },
      { title: "Shoot close", body: "We shot on a tripod with a Sony A7 III, squeezed into the elevator car with the cast. Most of the coverage is close: the button panel, the floor display, the hands, the note, the back of a neck." },
      { title: "Cut on repetition", body: "The edit is built on repetition: the same floors, the same rehearsed smile, the same doors, until the payoff of the note on the floor. A cool steel-blue grade and the score carry the anxiety he never says out loud." },
    ],
    stills: [
      { src: `${base("overthinking")}/still-1.jpg`, caption: "Stepping into the elevator" },
      { src: `${base("overthinking")}/still-2.jpg`, caption: "Rehearsing, again" },
      { src: `${base("overthinking")}/still-3.jpg`, caption: "The crumpled yellow note" },
      { src: `${base("overthinking")}/still-4.jpg`, caption: "Second thoughts" },
      { src: `${base("overthinking")}/still-5.jpg`, caption: "Waiting in the hallway" },
      { src: `${base("overthinking")}/still-6.jpg`, caption: "The script, forgotten" },
    ],
    outtakes: [
      { src: `${base("overthinking")}/outtake-1.mp4`, poster: `${base("overthinking")}/outtake-1.jpg`, caption: "Breaking character in the hallway" },
      { src: `${base("overthinking")}/outtake-2.mp4`, poster: `${base("overthinking")}/outtake-2.jpg`, caption: "Alternate take: rehearsing in the elevator" },
      { src: `${base("overthinking")}/outtake-3.mp4`, poster: `${base("overthinking")}/outtake-3.jpg`, caption: "Fixing the tie, one more time" },
      { src: `${base("overthinking")}/outtake-4.mp4`, poster: `${base("overthinking")}/outtake-4.jpg`, caption: "Hallway profile that didn't make the cut" },
      { src: `${base("overthinking")}/outtake-5.mp4`, poster: `${base("overthinking")}/outtake-5.jpg`, caption: "Silhouette exit, discarded" },
      { src: `${base("overthinking")}/outtake-6.mp4`, poster: `${base("overthinking")}/outtake-6.jpg`, caption: "Another angle on the note" },
    ],
    bts: [
      { src: `${base("overthinking")}/bts-1.jpg`, caption: "Colin behind the camera, all of us inside one elevator" },
    ],
    btsNote: "A small crew, a tripod and an elevator car that barely fit all of us. Here is the set, and the takes that stayed on the cutting-room floor.",
  },
  {
    slug: "playback",
    title: "Playback",
    year: 2026,
    runtime: "4 min 2 s",
    youtubeId: "cFgMZGAuIRU",
    logline: "In a world of AI-made media, one disc might hold the last human story.",
    blurb: "In a world flooded with AI-made media, Carlos risks everything for a disc that may hold the last human story. Shot in 4K in a darkened screening room, it moves from a glossy fake ad to a screening of Metropolis to a glowing title card.",
    synopsis:
      "In a dystopian world where the media landscape has been overrun by soulless AI-generated content and what we used to know as “authentic” is now illegal, Carlos seeks solace in what may be the last surviving piece of authentic human-made media. He acquires a mysterious disc from an enigmatic seller operating out of one of the last movie theaters on Earth, where Metropolis (a film almost 187 years old) still flickers across the screen. After narrowly escaping the authorities of this world and watching the content of the mysterious disc, Carlos experiences a profound revelation that forces him to question his humanity and the world he thought he understood.",
    accent: "#FF6B5E",
    loop: `${base("playback")}/loop.mp4`,
    poster: `${base("playback")}/poster.jpg`,
    role: ["Co-director", "Cinematography", "Sound"],
    team: "Haoyan Jiang (co-director, screenplay)",
    format: "4K UHD · 23.98 fps · Sony A7 III",
    tools: "DaVinci Resolve: edit, color, sound, titles",
    stats: [
      { value: "6", label: "movements, from a fake AI ad to the last human story" },
      { value: "4K", label: "UHD capture, for room to reframe and stabilize in post" },
      { value: "4:02", label: "running time, credits and dedication included" },
    ],
    details: [
      { label: "Title", value: "Playback" },
      { label: "Year", value: "2026" },
      { label: "Runtime", value: "4 min 2 s" },
      { label: "Country", value: "United States" },
      { label: "Produced by", value: "Arts Intensive Program, Stanford University" },
      { label: "Shooting format", value: "Digital, 4K UHD, 23.98 fps / color" },
      { label: "Camera", value: "Sony A7 III" },
      { label: "Post-production", value: "DaVinci Resolve (edit, color, sound, title design)" },
    ],
    credits: [
      { role: "A film by", names: ["Mathias Becerra", "Haoyan Jiang"] },
      { role: "Screenplay", names: ["Haoyan Jiang"] },
      { role: "Cinematography", names: ["Haoyan Jiang", "Mathias Becerra"] },
      { role: "Sound", names: ["Kai Wang", "Mathias Becerra"] },
      { role: "Featuring", names: ["Colin Paul Weis", "Dmytro Hryshchuk"] },
      { role: "Technical support", names: ["Jake Chamberlain", "David Bowsky", "Tania Claudia Castillo", "Sarah Evelyn Genge", "Jeanne Zhang"] },
      { role: "Faculty advisors", names: ["Adam Tobin", "Claire Haughey"] },
      { role: "Special thanks", names: ["Kae Heller", "Rishi Ravi", "Lionel Nielsen Humphreys", "Andrew Gio Kang", "Jorge Ramos", "Lilli Sperry Whelan"] },
    ],
    dedication: "In memory of Nena Becerra (2011–2026)",
    approach: [
      { title: "Things you can hold", body: "Playback is about the value of media made by people, so it leans on objects: a disc, a player, a cinema seat, a projector beam. The theater scenes stay dark and low, with faces half in shadow." },
      { title: "Too clean, then grain", body: "The world of synthetic media arrives as a glossy fake ad, “TrueFrameAI”, built to feel too clean next to the dark grain of the theater that follows it." },
      { title: "The most human footage", body: "What Carlos finds on the disc is intimate, everyday phone footage: a river, a laugh, a mountain path. The most human thing we could put on screen, framed small inside the dark." },
    ],
    shotList: [
      { shot: "1A", size: "WS", planned: "Cinema screen", frame: `${base("playback")}/shot-1a.jpg`, result: "Metropolis fills the screen of the last theater." },
      { shot: "1C", size: "CU", planned: "Projector", frame: `${base("playback")}/shot-1c.jpg`, result: "The projector beam, shot into the lens." },
      { shot: "1E", size: "MFS", planned: "Carlos in his seat", frame: `${base("playback")}/shot-1e.jpg`, result: "Carlos alone among empty seats." },
      { shot: "10", size: "POV", planned: "Movie title: white letters on a black background", frame: `${base("playback")}/scene-6.jpg`, result: "The title became warm, glowing letters with a red record light." },
    ],
    scenes: [
      { start: "0:00", seconds: 18, title: "The feed", frame: `${base("playback")}/scene-1.jpg`, line: "A TrueFrameAI ad: perfect faces, perfect light." },
      { start: "0:18", seconds: 34, title: "The last theater", frame: `${base("playback")}/scene-2.jpg`, line: "Metropolis still flickers for an audience of one." },
      { start: "0:52", seconds: 68, title: "The seller", frame: `${base("playback")}/scene-3.jpg`, line: "A stranger in sunglasses slips into the row behind him." },
      { start: "2:00", seconds: 38, title: "The escape", frame: `${base("playback")}/scene-4.jpg`, line: "Disc in hand, out through the back door." },
      { start: "2:38", seconds: 52, title: "What's on the disc", frame: `${base("playback")}/scene-5.jpg`, line: "Everyday footage, and a face that changes." },
      { start: "3:30", seconds: 32, title: "Title and credits", frame: `${base("playback")}/scene-6.jpg`, line: "The glowing title card, then the dedication." },
    ],
    stills: [
      { src: `${base("playback")}/still-1.jpg`, caption: "TrueFrameAI: the synthetic feed" },
      { src: `${base("playback")}/still-2.jpg`, caption: "Carlos watches" },
      { src: `${base("playback")}/still-3.jpg`, caption: "The enigmatic seller" },
      { src: `${base("playback")}/still-4.jpg`, caption: "One of the last movie theaters on Earth" },
      { src: `${base("playback")}/still-5.jpg`, caption: "Through the back door" },
      { src: `${base("playback")}/still-6.jpg`, caption: "What's on the disc" },
    ],
    outtakes: [
      { src: `${base("playback")}/outtake-1.mp4`, poster: `${base("playback")}/outtake-1.jpg`, caption: "A toast that went sideways" },
    ],
    bts: [
      { src: `${base("playback")}/bts-1.jpg`, caption: "Between setups" },
      { src: `${base("playback")}/bts-2.jpg`, caption: "Setting up a shot in the dark" },
      { src: `${base("playback")}/bts-3.jpg`, caption: "Blocking the living-room scene" },
      { src: `${base("playback")}/bts-4.jpg`, caption: "Lit set with boom mic" },
    ],
    btsNote: "Playback moved from a darkened screening room and its hallways to a living-room set for the last scene, lit low so faces stay half in shadow.",
  },
];

export const getFilm = (slug: string) => FILMS.find((f) => f.slug === slug);
