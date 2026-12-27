/* Dati del gioco: capitoli, livelli, risposte corrette e skin del bottone.
   Per aggiungere un livello: crea la sua <section data-level="ID"> in index.html,
   aggiungi qui l'ID nel capitolo con le sue risposte e i testi in js/i18n.js. */

window.GAME_DATA = {
  // Monete per livello: stelle × COINS_PER_STAR. Bonus extra al completamento di un capitolo.
  COINS_PER_STAR: 5,
  CHAPTER_BONUS: 25,

  chapters: [
    {
      id: "c1",
      levels: ["01", "02", "03", "04", "05"],
      reward: "gold",
    },
    {
      id: "c2",
      levels: ["06", "07", "08", "09", "10"],
      reward: "neon",
    },
    {
      id: "c3",
      levels: ["11", "12", "13", "14", "15"],
      reward: "jelly",
    },
    {
      id: "c4",
      levels: ["16", "17", "18", "19", "20"],
      reward: "prism",
    },
    {
      id: "c5",
      levels: ["21", "22", "23", "24", "25"],
      reward: "chrome",
    },
    {
      id: "c6",
      levels: ["26", "27", "28", "29", "30"],
      reward: "contrast",
    },
  ],

  // Per ogni livello: gli ID degli input che devono essere selezionati
  // e i nomi dei gruppi di risposte (uno per domanda).
  levels: {
    "01": { answers: ["tag-h1"], groups: ["etiqueta"] },
    "02": { answers: ["selector-dot"], groups: ["selector"] },
    "03": { answers: ["list-ul", "item-li"], groups: ["lista-padre", "lista-hijo"] },
    "04": { answers: ["width-130", "model-border"], groups: ["ancho", "modelo"] },
    "05": { answers: ["layout-grid", "grid-small-two", "grid-wide-four"], groups: ["modo-grid", "columnas-base", "columnas-wide"] },
    "06": { answers: ["cascade-purple", "cascade-new-blue"], groups: ["cascada-primera", "cascada-segunda"] },
    "07": { answers: ["form-label-for", "form-field-id", "form-type-button"], groups: ["atributo-etiqueta", "atributo-campo", "tipo-boton"] },
    "08": { answers: ["css-round", "css-center"], groups: ["forma", "alineacion"] },
    "09": { answers: ["scope-child"], groups: ["selector-hijo"] },
    "10": { answers: ["patch-aria", "patch-focus"], groups: ["parche-nombre", "parche-foco"] },
    // Capitolo 3 · Flexbox
    "11": { answers: ["fx-display-flex", "fx-gap-gap"], groups: ["fx-display", "fx-gap"] },
    "12": { answers: ["fx-main-justify", "fx-cross-align"], groups: ["fx-main", "fx-cross"] },
    "13": { answers: ["fx-a-between", "fx-b-evenly"], groups: ["fx-shelf-a", "fx-shelf-b"] },
    "14": { answers: ["fx-grow-grow", "fx-shrink-zero"], groups: ["fx-grow", "fx-shrink"] },
    "15": { answers: ["fx-dir-colrev", "fx-wrap-wrap", "fx-order-order"], groups: ["fx-dir", "fx-wrap", "fx-order"] },
    // Capitolo 4 · Animazioni
    "16": { answers: ["an-name-name", "an-dur-dur"], groups: ["an-name", "an-dur"] },
    "17": { answers: ["tr-prop-transform", "tr-dur-dur"], groups: ["tr-prop", "tr-dur"] },
    "18": { answers: ["rc-ease-out", "rc-loop-inf"], groups: ["rc-ease", "rc-loop"] },
    "19": { answers: ["pd-origin-top", "pd-dir-alt"], groups: ["pd-origin", "pd-dir"] },
    "20": { answers: ["gr-stop-paused", "gr-media-reduce"], groups: ["gr-stop", "gr-media"] },
    // Capitolo 5 · Responsive
    "21": { answers: ["rs-width-max", "rs-height-auto"], groups: ["rs-width", "rs-height"] },
    "22": { answers: ["rs-fs-clamp", "rs-wrap-any"], groups: ["rs-fs", "rs-wrap"] },
    "23": { answers: ["rs-cols-fit", "rs-ratio-one"], groups: ["rs-cols", "rs-ratio"] },
    "24": { answers: ["rs-mq-max", "rs-cq-container"], groups: ["rs-mq", "rs-cq"] },
    "25": { answers: ["rs-vp-device", "rs-tap-44"], groups: ["rs-vp", "rs-tap"] },
    // Capitolo 6 · Accessibilità
    "26": { answers: ["ax-name-label", "ax-icon-hidden"], groups: ["ax-name", "ax-icon"] },
    "27": { answers: ["ax-color-dark", "ax-ratio-45"], groups: ["ax-color", "ax-ratio"] },
    "28": { answers: ["ax-focus-visible", "ax-el-button"], groups: ["ax-focus", "ax-el"] },
    "29": { answers: ["ax-label-for", "ax-err-describe"], groups: ["ax-label", "ax-err"] },
    "30": { answers: ["ax-alt-desc", "ax-head-order"], groups: ["ax-alt", "ax-head"] },
  },

  // Skin del bottone. price: costo in monete; reward: si sblocca solo completando quel capitolo.
  skins: [
    { id: "red", price: 0 },
    { id: "mint", price: 30 },
    { id: "ocean", price: 45 },
    { id: "candy", price: 60 },
    { id: "void", price: 90 },
    { id: "gold", reward: "c1" },
    { id: "neon", reward: "c2" },
    { id: "jelly", reward: "c3" },
    { id: "prism", reward: "c4" },
    { id: "chrome", reward: "c5" },
    { id: "contrast", reward: "c6" },
  ],
};
