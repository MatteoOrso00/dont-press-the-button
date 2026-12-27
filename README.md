# Non premere il bottone

Un escape game nel browser per imparare HTML e CSS. C'è una sola regola: non premere il bottone rosso. Ovviamente lo premi, e da lì devi riparare la pagina livello dopo livello per trovare l'uscita.

**Gioca:** https://matteoorso00.github.io/dont-press-the-button/

![La schermata iniziale: il bottone rosso da non premere](docs/screenshots/home.jpg)

Nato come esercizio di 30 minuti in classe, è diventato un gioco completo: 30 livelli, sei capitoli, monete, skin da sbloccare e tre lingue.

## Come si gioca

- Ogni livello è una stanza con un problema da sistemare. Scegli la riga di codice giusta per ogni domanda.
- Nei capitoli dal 3 in poi la risposta si applica dal vivo alla scena: vedi subito cosa fa ogni proprietà.
- Quando la soluzione è corretta, il coperchio di sicurezza si apre e puoi premere il bottone d'uscita.
- Senza errori ottieni 3 stelle; ogni stella vale 5 monete.
- Completare i cinque livelli di un capitolo sblocca il successivo, dà 25 monete bonus e una skin speciale per il bottone.
- Con le monete compri altre skin nel negozio.

## Capitoli

| Capitolo | Livelli | Argomenti | Premio |
|---|---|---|---|
| 1 · Le basi | 1-1 → 1-5 | Tag, classi, liste, box model, griglie | Skin Oro |
| 2 · La riparazione | 2-1 → 2-5 | Cascata, form, selettori, accessibilità di base | Skin Neon |
| 3 · Flexbox | 3-1 → 3-5 | `display: flex`, `gap`, `justify-content`, `align-items`, `flex-grow`, `flex-direction`, `order` | Skin Gelatina |
| 4 · Animazioni | 4-1 → 4-5 | `@keyframes`, `transition`, curve di velocità, `transform-origin`, `animation-play-state`, `prefers-reduced-motion` | Skin Prisma |
| 5 · Responsive | 5-1 → 5-5 | Immagini fluide, `clamp()` e unità `cqi`, `auto-fit` con `minmax()`, `@media` e `@container`, meta viewport | Skin Cromo |
| 6 · Accessibilità | 6-1 → 6-5 | `aria-label`, contrasto, `:focus-visible`, etichette dei form, testo alternativo e titoli | Skin Alto contrasto |

### Capitolo 4 · Animazioni

- **Il dormiglione:** collega le keyframe con `animation-name` e una durata.
- **La porta scorrevole:** fai scorrere le porte della metro con `transition`.
- **Gran premio:** fai frenare la macchina sul traguardo con `ease-out` e ripeti la gara.
- **L'ipnotista:** appendi il pendolo con `transform-origin` e fallo oscillare con `alternate`.
- **La giostra:** fermala con `animation-play-state` e rispetta `prefers-reduced-motion`.

### Capitolo 5 · Responsive

Ogni scena mostra un telefono e un tablet finti, e le regole si vedono dentro gli schermi.

- **Il poster che sborda:** `max-width: 100%` e `height: auto`.
- **Il titolo che urla:** testo fluido con `clamp()` e parole lunghe spezzate con `overflow-wrap`.
- **La griglia elastica:** colonne automatiche con `repeat(auto-fit, minmax())` e card quadrate.
- **Il menu che non ci sta:** l'hamburger con `@media`, e la differenza con `@container`.
- **Il dito grosso:** il meta viewport e aree da toccare di almeno 44px.

### Capitolo 6 · Accessibilità

Ogni scena ha un pannello che mostra cosa legge un lettore di schermo, e la frase cambia con le tue risposte.

- **Il bottone senza nome:** un nome con `aria-label`, l'icona decorativa nascosta con `aria-hidden`.
- **Il biglietto sbiadito:** contrasto del testo e minimo WCAG AA di 4,5:1.
- **Il focus scomparso:** `:focus-visible` e perché usare `<button>`.
- **Il form muto:** `<label for>` e messaggi d'errore collegati con `aria-describedby`.
- **La pagina da ascoltare:** testo alternativo che descrive e titoli in ordine.

## Screenshot

| | |
|---|---|
| ![Mappa dei capitoli con le spie di avanzamento](docs/screenshots/mappa.jpg) | ![Livello di Flexbox: centrare il bottone timido sul palco](docs/screenshots/flexbox.jpg) |
| Mappa a pannello di comando | Capitolo 3 · Flexbox |
| ![Livello di animazioni: la gara con le curve di velocità](docs/screenshots/animazioni.jpg) | ![Livello responsive: il titolo fluido su telefono e tablet](docs/screenshots/responsive.jpg) |
| Capitolo 4 · Animazioni | Capitolo 5 · Responsive |
| ![Livello di accessibilità: il lettore di schermo legge il bottone](docs/screenshots/accessibilita.jpg) | ![Riepilogo di fine capitolo con stelle, monete e nuova skin](docs/screenshots/capitolo-completato.jpg) |
| Capitolo 6 · Accessibilità | Capitolo completato |
| ![Negozio delle skin per il bottone](docs/screenshots/negozio.jpg) | ![Il gioco su telefono: un livello del capitolo Responsive](docs/screenshots/mobile-livello.jpg) |
| Negozio delle skin | Su telefono |

## Caratteristiche

- Tre lingue: italiano, inglese e spagnolo, con un interruttore nell'intestazione.
- Mappa a pannello di comando con spie di avanzamento e progressi salvati nel browser.
- Bottone 3D che si preme davvero, coperchio di sicurezza sull'uscita e transizioni a cerchio tra le stanze.
- Riepilogo animato con stelle e monete che volano fino al contatore.
- Undici skin per il bottone, sei delle quali si sbloccano solo completando un capitolo.
- Pensato per desktop e mobile.
- Rispetta la preferenza di sistema "riduci movimento".

## Tecnologia

HTML, CSS e JavaScript senza librerie e senza build. I progressi si salvano in `localStorage`.

```
index.html          tutte le scene del gioco
favicon.svg         logo e icona della scheda
docs/screenshots/   immagini di questo README
css/style.css       stile di base e bottone 3D
css/levels.css      scene dei capitoli 1 e 2
css/flexbox.css     capitolo 3
css/anim.css        capitolo 4
css/responsive.css  capitolo 5
css/a11y.css        capitolo 6
css/a11y-variants.css  frasi del lettore di schermo (generato)
css/game.css        mappa, negozio, riepilogo, intestazione
css/motion.css      animazioni dell'interfaccia
js/levels.js        capitoli, risposte e skin
js/i18n.js          testi in italiano, inglese e spagnolo
js/game.js          logica del gioco
```

## Provarlo in locale

Serve un piccolo server, perché il browser non carica CSS e JS da `file://` in tutti i casi:

```bash
python3 -m http.server 8000
```

Poi apri http://localhost:8000.

## Aggiungere un livello

1. Crea la sua `<section data-level="ID">` in `index.html`.
2. Aggiungi l'ID al capitolo in `js/levels.js`, con le risposte corrette.
3. Scrivi i testi in `js/i18n.js` nelle tre lingue.
