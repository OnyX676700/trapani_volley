// app/data/video.ts
// Video "La TV": interviste, backstage e highlights dal canale YouTube del club.
// Ordine: dal più recente al più vecchio (il primo è il video in evidenza).

export type VideoItem = {
  youtubeId: string;
  title: string;
  tag: string;
};

export const VIDEO: VideoItem[] = [
  { youtubeId: "rlzmTqL_-Oc", title: "Trapani Volley, l'analisi di coach Schifano", tag: "Interviste" }, // 18 nov 2026
  { youtubeId: "Y96Wd57PM6A", title: "Volley maschile serie D, il Trapani soffre ma supera il Monreale: finisce 3-1", tag: "Highlights" }, // 14 nov 2026
  { youtubeId: "neEJzo5lORE", title: "Trapani Volley, vincono le formazioni granata in Serie D", tag: "Highlights" }, // 10 nov 2026
  { youtubeId: "Gam4I7LOgMg", title: "Trapani Volley, al via una nuova stagione", tag: "Interviste" }, // 22 ott 2026
];