/* Pop-up stories for the Interactive Studio: what each object opens when clicked.
 * Keyed by asset id (see ASSETS in StudioRoom.tsx). Media lives in /public/studio/stories/
 * (content-hashed); for "youtube" media, `src` is the video id. Edit `title` and `text` freely. */

export type StoryMedia = { type: "image" | "video" | "youtube"; src: string; poster?: string; w: number; h: number; alt: string; rate?: number };
export type Story = { title: string; text: string; media: StoryMedia[] };

export const STORIES: Record<string, Story> = {
  reachy: {
    title: "Reachy Mini · Human-robot interaction",
    text: "At Stanford's Human Perception Lab I work on multimodal human-robot interaction. My honors thesis asks whether robots like Reachy can make language learning more meaningful.",
    media: [
      { type: "video", src: "/studio/stories/reachy-7d665a41.mp4", poster: "/studio/stories/reachy-poster-8ab56866.webp", w: 478, h: 850, alt: "Mathias sitting at a table with Reachy Mini" },
    ],
  },
  "mocap-suit": {
    title: "Connection · Motion capture",
    text: "Stephanie Zhao and I improvised a duet in motion-capture suits, then turned it into a short film about two strangers finding a shared rhythm.",
    media: [
      { type: "video", src: "/studio/stories/mocap-suit-9f2cb549.mp4", poster: "/studio/stories/mocap-suit-poster-de7794cd.webp", w: 720, h: 792, alt: "Two dancers in motion-capture suits, with their live 3D skeletons below" },
    ],
  },
  headphones: {
    title: "Seeing a voice",
    text: "An animation of the vocal tract singing along, word by word: a place where music meets the science of speech.",
    media: [
      { type: "video", src: "/studio/stories/headphones-05377374.mp4", poster: "/studio/stories/headphones-poster-ba34604c.webp", w: 720, h: 900, alt: "Animated cross-section of a head showing the tongue and lips forming sung words" },
    ],
  },
  vinyl: {
    title: "Composing music",
    text: "From the timeline in my music software to a live room: I compose and produce my own music.",
    media: [
      { type: "video", src: "/studio/stories/music-player-84826116.mp4", poster: "/studio/stories/music-player-poster-cbff3899.webp", w: 720, h: 900, alt: "A music production session on screen next to footage of a performance" },
    ],
  },
  plush: {
    title: "Building a game",
    text: "A Sonic-inspired 3D platformer I've been building: running, jumping and collecting rings.",
    media: [
      { type: "video", src: "/studio/stories/sonic-gameplay-461dc819.mp4", poster: "/studio/stories/sonic-gameplay-poster-1db07606.webp", w: 960, h: 574, alt: "Gameplay of a blue character running through a 3D level" },
    ],
  },
  "printer-3d": {
    title: "3D printing",
    text: "Fresh off the 3D printer: a little blue dog with a red bow.",
    media: [
      { type: "image", src: "/studio/stories/3d-print-bc52ab8a.webp", w: 675, h: 1200, alt: "A blue 3D-printed dog wearing a red ribbon" },
    ],
  },
  camera: {
    title: "Behind the camera",
    text: "Lights, tripod, interview: setting up a shoot for one of my films.",
    media: [
      { type: "image", src: "/studio/stories/camera-action-4678926d.webp", w: 1024, h: 768, alt: "An interview being filmed with studio lights and a camera on a tripod" },
    ],
  },
  projector: {
    title: "Filmmaking",
    text: "Framing a scene inside an elevator. Every short film starts with a shot like this.",
    media: [
      { type: "image", src: "/studio/stories/filmaking-shot-eca1f012.webp", w: 1200, h: 900, alt: "Filming an actor in an elevator with a camera on a tripod" },
    ],
  },
  "chicha-morada": {
    title: "A taste of home",
    text: "Chicha morada, Peru's purple-corn drink, shared around the table.",
    media: [
      { type: "image", src: "/studio/stories/chicha-morada-1fa1d5ad.webp", w: 1200, h: 900, alt: "Mathias and others at a table in a Peruvian restaurant" },
      { type: "image", src: "/studio/stories/chicha-morada-2-dff4e750.webp", w: 1024, h: 768, alt: "Mathias and friends at a waterfront table" },
    ],
  },
  badge: {
    title: "Stanford Medicine · Biomedical Data Science",
    text: "My badge as a Program Assistant in the School of Medicine's Biomedical Data Science department.",
    media: [
      { type: "image", src: "/studio/stories/id-card-table-40b51f26.webp", w: 1200, h: 900, alt: "Stanford Medicine ID badge: Biomedical Data Science, Program Assistant" },
    ],
  },
  "iso-shirt": {
    title: "I designed the ISO 2026 shirt",
    text: "“The World Is Ours”: the shirt I designed for Stanford's International Student Orientation, worn by around 200 international freshmen.",
    media: [
      { type: "image", src: "/studio/stories/iso-tshirt-54439b9f.webp", w: 900, h: 1200, alt: "Red ISO 2026 T-shirt reading The World Is Ours" },
      { type: "image", src: "/studio/stories/iso-tshirt-2-fcb1f484.webp", w: 900, h: 1200, alt: "Back of the ISO T-shirt with country names" },
    ],
  },
  llama: {
    title: "Animal friends",
    text: "Up close with a new friend.",
    media: [
      { type: "image", src: "/studio/stories/llama-plushie-2020f1d3.webp", w: 1200, h: 1200, alt: "Mathias smiling while holding a sloth" },
    ],
  },
  "origami-dog": {
    title: "Origami",
    text: "Dogs, peacocks and birds: folding paper, one crease at a time.",
    media: [
      { type: "image", src: "/studio/stories/origami-cocker-be074cd9.webp", w: 900, h: 1200, alt: "Origami dog on a shelf" },
      { type: "image", src: "/studio/stories/origami-1-237cd957.webp", w: 1200, h: 954, alt: "White origami peacock" },
      { type: "image", src: "/studio/stories/origami-2-db95455f.webp", w: 528, h: 960, alt: "Blue and white origami bird" },
      { type: "image", src: "/studio/stories/origami-3-f6968f8b.webp", w: 839, h: 960, alt: "Purple origami bird" },
      { type: "image", src: "/studio/stories/origami-4-d0f1c262.webp", w: 960, h: 690, alt: "Origami dog and peacock among flowers" },
      { type: "image", src: "/studio/stories/origami-5-e45d475c.webp", w: 960, h: 528, alt: "White origami bird" },
    ],
  },
  "peru-flag": {
    title: "Peru",
    text: "Holding the Peruvian flag at Machu Picchu. Home, always.",
    media: [
      { type: "image", src: "/studio/stories/peru-flag-2dbbd66b.webp", w: 886, h: 882, alt: "Mathias holding the Peruvian flag in front of Machu Picchu" },
      { type: "image", src: "/studio/stories/picture-wall-3-34918236.webp", w: 1200, h: 799, alt: "A group of friends holding the Peruvian flag on Stanford's campus" },
    ],
  },
  "postcard-archway": {
    title: "Research poster · AISES",
    text: "Presenting “Empowering Digitally Disadvantaged Languages”: community-led terminology and policy research for inclusive digital standards.",
    media: [
      { type: "image", src: "/studio/stories/picture-2-wall-4264c8f5.webp", w: 900, h: 1200, alt: "Mathias next to his research poster at the AISES conference" },
    ],
  },
  "postcard-mountain": {
    title: "Peruvians at Stanford",
    text: "Celebrating with friends and the Peruvian flag on campus.",
    media: [
      { type: "image", src: "/studio/stories/picture-wall-3-34918236.webp", w: 1200, h: 799, alt: "A group of friends holding the Peruvian flag under Stanford's arcades" },
    ],
  },
  plant: {
    title: "School days",
    text: "Before Stanford: school days back home.",
    media: [
      { type: "image", src: "/studio/stories/plant-89b53c79.webp", w: 1152, h: 864, alt: "Mathias in a school uniform in a classroom with a potted plant" },
    ],
  },
  calendar: {
    title: "Wata Killakuna 2024",
    text: "A Quechua calendar (“Wata Killakuna”, the months of the year) that keeps my language and Andean culture close.",
    media: [
      { type: "image", src: "/studio/stories/quechua-calendar-cfebb63a.webp", w: 900, h: 1200, alt: "Mathias holding the Wata Killakuna 2024 calendar" },
    ],
  },
  "symsys-cap": {
    title: "SymSys Advising Fellow",
    text: "As a first-gen international student and SymSys Advising Fellow, I help make Symbolic Systems a little more accessible.",
    media: [
      { type: "image", src: "/studio/stories/symsys-cap-e5968ec0.webp", w: 898, h: 910, alt: "Mathias's SymSys Advising Fellow profile" },
    ],
  },
  "vr-headset": {
    title: "Virtual Human Interaction Lab",
    text: "Building in virtual reality: I worked at Stanford's Virtual Human Interaction Lab.",
    media: [
      { type: "image", src: "/studio/stories/vr-headset-bf928998.webp", w: 1200, h: 716, alt: "A wooden mannequin standing in a virtual reality scene" },
    ],
  },
  "origami-humanoid": {
    title: "Giant origami",
    text: "A time-lapse of folding one giant sheet of paper, from the first crease to the finished figure.",
    media: [
      { type: "video", src: "/studio/stories/origami-video-f26d5207.mp4", poster: "/studio/stories/origami-video-poster-a5c0efb2.webp", w: 464, h: 832, alt: "Time-lapse of two people folding a giant sheet of paper on the floor" },
    ],
  },
  "board-game": {
    title: "Tabletop game: AI futures",
    text: "A card game about steering AI: train or stay safe, push the doom track up or keep it down.",
    media: [
      { type: "image", src: "/studio/stories/board-game-4-78e8097c.webp", w: 1200, h: 900, alt: "The game laid out on a table: cards, tokens and the doom track" },
      { type: "image", src: "/studio/stories/board-game-1-22a3293d.webp", w: 1200, h: 900, alt: "Round summary and Export Controls cards" },
      { type: "image", src: "/studio/stories/board-game-2-d8418088.webp", w: 1200, h: 900, alt: "Aligned and Accelerationist cards next to a stack of 404 cards" },
      { type: "image", src: "/studio/stories/board-game-3-ccf0e13f.webp", w: 1200, h: 900, alt: "Train and Safe cards with orange tokens" },
    ],
  },
  "postcard-lighthouse": {
    title: "Moments from home",
    text: "A collage of moments from Peru: family, mountains, markets and old streets.",
    media: [
      { type: "image", src: "/studio/stories/picture-1-wall-7d7fece9.webp", w: 960, h: 1200, alt: "A photo collage of family, landscapes and streets in Peru" },
    ],
  },
  monitor: {
    title: "Music waveform visualization",
    text: "Visualizing music waveforms with FL Studio and 3D imagery, from my YouTube channel.",
    media: [
      { type: "youtube", src: "Ue30f29NB2o", w: 16, h: 9, alt: "Music Waveform Visualization Using FL Studio and 3D Imagery" },
    ],
  },
  "flag-bunting": {
    title: "International Student Orientation",
    text: "Around 200 international freshmen from 50 countries wore the T-shirt I designed at ISO, one of the best designs the event has used.",
    media: [
      { type: "image", src: "/studio/stories/iso-team-a74f8c12.webp", w: 1200, h: 859, alt: "The ISO team in red \u201cThe World Is Ours\u201d T-shirts outside the Bechtel International Center" },
    ],
  },
  recipe: {
    title: "Peruvian food, coast to coast",
    text: "Inviting friends, and getting invited, to Peruvian restaurants around California and New York: a taste of home I love to share.",
    media: [
      { type: "image", src: "/studio/stories/peru-food-2-c0635b01.webp", w: 900, h: 1200, alt: "A friend behind a tray of ceviches" },
      { type: "image", src: "/studio/stories/peru-food-6-7e010e9f.webp", w: 900, h: 1200, alt: "Lomo saltado with rice" },
      { type: "image", src: "/studio/stories/peru-food-7-0dff39cc.webp", w: 900, h: 1200, alt: "Arroz con mariscos" },
      { type: "image", src: "/studio/stories/peru-food-5-94347c41.webp", w: 900, h: 1200, alt: "A friend at a Peruvian restaurant, amazed by the food" },
      { type: "image", src: "/studio/stories/peru-food-1-a2ec0808.webp", w: 1200, h: 900, alt: "A seafood rice dish in a skillet" },
      { type: "image", src: "/studio/stories/peru-food-8-af382e80.webp", w: 900, h: 1200, alt: "Ceviche with scallops and sweet potato" },
      { type: "image", src: "/studio/stories/peru-food-3-5ad59d08.webp", w: 1200, h: 900, alt: "Two shared plates on the table" },
      { type: "image", src: "/studio/stories/peru-food-4-e2ed9663.webp", w: 900, h: 1200, alt: "The storefront of a Peruvian restaurant" },
    ],
  },
  sketchbook: {
    title: "Nightfall · Concept sketches",
    text: "My hand-drawn concepts for Nightfall, our narrative platformer: the original Infinity Train, Butch, Mara and the Conductor.",
    media: [
      { type: "image", src: "/studio/stories/nightfall-train-97b920a5.webp", w: 768, h: 506, alt: "Pencil sketch of the Infinity Train interior" },
      { type: "image", src: "/studio/stories/nightfall-butch-8d34d7c6.webp", w: 1200, h: 680, alt: "Character sheet of Butch with facial expressions" },
      { type: "image", src: "/studio/stories/nightfall-mara-7fcd31c8.webp", w: 1001, h: 1200, alt: "Character sheet of Mara" },
      { type: "image", src: "/studio/stories/nightfall-conductor-8edd12f2.webp", w: 1200, h: 902, alt: "Sketches of the Conductor and train creatures" },
      { type: "image", src: "/studio/stories/nightfall-cars-6cf16f31.webp", w: 1200, h: 948, alt: "Train cars sketch, each car a different world" },
      { type: "image", src: "/studio/stories/nightfall-map-458cd6e7.webp", w: 1200, h: 848, alt: "Concept map of puzzles, exploration and dialogue" },
      { type: "image", src: "/studio/stories/nightfall-shield-7b6c78d7.webp", w: 1200, h: 822, alt: "Sketch of the camouflage shield mechanic" },
    ],
  },
  print: {
    title: "PERU · Risograph poster",
    text: "My final personal poster: the Andes in flat color, separated into four risograph inks (cornflower, fluorescent pink, yellow and black). See every plate on the Personal Artifacts page.",
    media: [
      { type: "image", src: "/artifacts/peru-poster-bcfd47a1.webp", w: 1111, h: 1652, alt: "PERU poster: a pink peak, orange and yellow mountains, green hills and a purple road running toward them" },
    ],
  },
  controller: {
    title: "Keep Up, Gita! · Gitandem",
    text: "Gameplay from the pixel-art maze game I built for Gitandem: walk the hallway at a pace Gita, the following robot, can keep up with, and reach the dock together.",
    media: [
      { type: "video", src: "/studio/stories/gitandem-gameplay-b51f8e51.mp4", poster: "/studio/stories/gitandem-gameplay-poster-9c863eb0.webp", w: 1008, h: 672, alt: "Pixel-art maze: a walker leads a small yellow robot through the hallway to the dock" },
    ],
  },
  marionette: {
    title: "Robotic Elmo",
    text: "Puppetry meets robotics: a plush Elmo head and feet on a jointed robot frame, with spring-loaded arms.",
    media: [
      { type: "image", src: "/studio/stories/elmo-marionette-11463810.webp", w: 900, h: 1200, alt: "An Elmo puppet head on a black jointed robot body with spring-loaded arms, standing on a pedestal behind glass" },
    ],
  },
  "circuit-board": {
    title: "Working with sensors",
    text: "At the electronics bench: a microcontroller on a breadboard, jumper wires and the soldering station, then checking the circuit on the bench supply (5.01 V).",
    media: [
      { type: "video", src: "/studio/stories/sensors-1-e89e9c63.mp4", poster: "/studio/stories/sensors-1-poster-3a311793.webp", w: 1280, h: 720, alt: "A microcontroller on a breadboard, its red LED blinking" },
      { type: "video", src: "/studio/stories/sensors-2-90b262d6.mp4", poster: "/studio/stories/sensors-2-poster-a94bcecf.webp", w: 1280, h: 720, alt: "Probe leads on the breadboard, then a bench power supply reading 5.01 volts" },
      { type: "image", src: "/studio/stories/sensors-bench-1-08b98bc7.webp", w: 1200, h: 900, alt: "Jumper wires, a parts box and a USB cable on a green electronics bench next to a laptop" },
      { type: "image", src: "/studio/stories/sensors-bench-2-0c305931.webp", w: 1200, h: 900, alt: "A soldering iron, flux paste and a breadboard circuit on the electronics bench" },
    ],
  },
  tablet: {
    title: "Kawsay Ripuy · Short film",
    text: "My animated short film, sped up 8×: the whole four-minute story in 30 seconds. The full version, with narration, is on my YouTube channel.",
    media: [
      { type: "video", src: "/studio/stories/kawsay-ripuy-fast-78c18410.mp4", poster: "/studio/stories/kawsay-ripuy-fast-poster-fe5add68.webp", w: 960, h: 540, alt: "Kawsay Ripuy, sped up: a boy in a plaid shirt in a dim room, then mountains and stars" },
    ],
  },
};
