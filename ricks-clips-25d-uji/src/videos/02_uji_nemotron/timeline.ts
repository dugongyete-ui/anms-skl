// TEMPLATE timeline (placeholder words). For a real video this file is GENERATED:
//   python3 src/engine/tools/timeline.py script.txt words.json ../../../public/<id>/voice.wav timeline.ts
export const FPS = 30;
export const OLD_TOTAL = 150;
export const WORDS: [string, number, number][] = [['Halo,', 0.2, 0.5], ['ini', 0.5, 0.7], ['uji', 0.7, 0.9], ['Nemotron.', 0.9, 1.4], ['Lihat,', 2.6, 2.9], ['aku', 2.9, 3.1], ['melambai!', 3.1, 3.7]];
export const CAPS: [number, number][] = [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 6]];   // caption kata per kata (aturan Nemotron)
export const SHOT_START: Record<string, number> = {intro: 0, wave: 75};
export const SHOT_REAL: Record<string, number> = {intro: 0, wave: 2.5};
export const WORDS_REAL = WORDS;
export const END_REAL = 5.0;
export const VOICE_END = 5.0;
export const WARP: [number, number][] = [[0, 0], [5, 5]];
export const warp = (t: number) => t;
