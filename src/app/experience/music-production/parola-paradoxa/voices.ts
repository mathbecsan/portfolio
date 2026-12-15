/* The 13 languages in the piece, with the voice credits from the video description (same order). */

export type Lang = { en: string; native: string; family: string; script: string; voice: string };

/* Order and credits follow the video description. */
export const LANGS: Lang[] = [
  { en: "Igbo", native: "Asụsụ Igbo", family: "Niger–Congo", script: "Latin", voice: "Sophia" },
  { en: "Quechua", native: "Runasimi", family: "Quechuan", script: "Latin", voice: "Dylan" },
  { en: "Ashaninka", native: "Asháninka", family: "Arawakan", script: "Latin", voice: "Stella" },
  { en: "French", native: "Français", family: "Indo-European", script: "Latin", voice: "Alexis Victor & choir" },
  { en: "Spanish", native: "Español", family: "Indo-European", script: "Latin", voice: "Sophia & Natalia" },
  { en: "Sinhala", native: "සිංහල", family: "Indo-European", script: "Sinhala", voice: "Sheruni" },
  { en: "English", native: "English", family: "Indo-European", script: "Latin", voice: "Mathias, Calvin" },
  { en: "Hindi", native: "हिन्दी", family: "Indo-European", script: "Devanagari", voice: "Anonymous contributor" },
  { en: "Mandarin Chinese", native: "普通话", family: "Sino-Tibetan", script: "Han characters", voice: "Zach" },
  { en: "Vietnamese", native: "Tiếng Việt", family: "Austroasiatic", script: "Latin", voice: "Vincent" },
  { en: "Portuguese", native: "Português", family: "Indo-European", script: "Latin", voice: "Anonymous contributor" },
  { en: "Korean", native: "한국어", family: "Koreanic", script: "Hangul", voice: "Anonymous contributor" },
  { en: "Japanese", native: "日本語", family: "Japonic", script: "Kana & kanji", voice: "Mathias" },
];
