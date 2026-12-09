import type { LevelDef } from "./engine";

/* Three rooms from the shoot. Legend:
 *  #  wall: blocks you, Gita and its view     A  armchair: blocks movement and view (tall back)
 *  g  glass: blocks movement, Gita sees through it     T  table: blocks movement, Gita sees over it
 *  .  floor   *  signal chip (points)   S  start   E  dock (finish) */
export const LEVELS: LevelDef[] = [
  {
    name: "The Hallway", place: "Long corridor · night", theme: "hall",
    tip: "Every corner costs Gita a spin. Long straight runs let it catch up.",
    map: [
      "#####################",
      "#S..*.#.......#..*..#",
      "#.###.#.#####.#.###.#",
      "#.#.....#*..#...#...#",
      "#.#.#####.#.#####.###",
      "#...*.....#....*....#",
      "###.#####.#.#######.#",
      "#...#.....#.....#...#",
      "#.###.#######.#.#.###",
      "#..*..#...*...#.....#",
      "#.#####.#####.#####.#",
      "#.........*........E#",
      "#####################",
    ],
  },
  {
    name: "The Atrium", place: "Glass walls and pedestal tables", theme: "atrium",
    tip: "Gita can see you through glass and over tables. A cart crosses the main aisle through the pillars: time your pass so it misses Gita, not just you.",
    map: [
      "#####################",
      "#S..g.....*.g.......#",
      "#...g.TT.TT.g.TT.TT.#",
      "#.*.g.......g...*...#",
      "#.ggg.TT.TT.ggg.TT..#",
      "#...................#",
      "#.TT.TT.#.#.TT.TT.T.#",
      "#..*....#*#.........#",
      "#ggg.ggg#.#ggg.gggg.#",
      "#.....T.....T....*..#",
      "#.TT..T.TT..T.TT.TT.#",
      "#....*.............E#",
      "#####################",
    ],
    movers: [{ x: 9, y: 5, axis: "y", min: 5, max: 9, speed: 1.4, kind: "cart" }],
  },
  {
    name: "The Lounge", place: "Armchairs and coffee tables", theme: "lounge",
    tip: "Armchair backs hide you completely. Two rolling chairs drift across the room.",
    map: [
      "#####################",
      "#S.....A.....A...*..#",
      "#.AA.A.A.TTT.A.AA.A.#",
      "#.A..A...TTT...A..A.#",
      "#.A.AAAA..*..AAAA.A.#",
      "#..*....A.T.A.......#",
      "#AAA.TT.A.T.A.TT.AAA#",
      "#.......A...A...*...#",
      "#.A.AAAA..A..AAAA.A.#",
      "#.A..A...TTT...A..A.#",
      "#.AA.A.A.TTT.A.AA.A.#",
      "#..*...A.....A.....E#",
      "#####################",
    ],
    movers: [
      { x: 9, y: 7, axis: "x", min: 9, max: 11, speed: 1.2, kind: "chair" },
      { x: 4, y: 5, axis: "y", min: 5, max: 7, speed: 1.1, kind: "chair" },
    ],
  },
];
