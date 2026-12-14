# Datastory — versione di lavoro

Questa cartella è **la versione di riferimento** della pagina. Il vecchio file
unico `../Datastory_updated.html` è stato eliminato: si lavora solo qui.

```
index.html          25 righe   struttura della pagina, meta, link ai CSS e al JS
css/tokens.css     ~380 righe  DESIGN SYSTEM: tutti i valori della pagina
css/style.css    ~1.300 righe  reset, animazioni, componenti (usano i token)
js/app.js       ~18.700 righe  logica e markup (usano i token)
img/                121 file   banconote dei finalisti + portafoglio
```

## Come aprirla

Doppio clic su `index.html`: non serve un server, perché `app.js` è caricato
come script classico e le immagini hanno percorsi relativi. I due `@import` in
cima al CSS scaricano i font da Google Fonts, quindi senza rete i caratteri
saranno quelli di sistema.

> Se modifichi un CSS e non vedi cambiare nulla, è la cache del browser:
> ricarica con `Ctrl+F5`.

## Il design system — `css/tokens.css`

È il file **centrale**: ogni decisione di stile della pagina vive lì dentro come
variabile CSS, e né `style.css` né `app.js` contengono più valori letterali
(niente `fontSize: 15`, niente `#1A1208`). Per cambiare l'aspetto della pagina
si tocca solo quel file.

Cosa c'è dentro, in ordine:

| Sezione | Token                                    | A cosa serve                                   |
| ------- | ---------------------------------------- | ---------------------------------------------- |
| 1       | `--font-display`, `--font-body`          | le due famiglie: Archivo e Lora                |
| 2       | `--fs-*`                                 | tutte le dimensioni del testo                  |
| 3       | `--fw-*`                                 | i pesi (400 → 900)                             |
| 4       | `--tracking-*`                           | spaziatura fra le lettere                      |
| 5       | `--leading-*`                            | interlinea                                     |
| 6       | `--text-*`                               | opacità del testo (gerarchia dei grigi)        |
| 7–9     | `--color-*`                              | inchiostro, carta, accenti, trasparenze, stati |
| 10      | `--illus-*`, `--chart-*`                 | colori delle illustrazioni e dei grafici       |
| 11      | `--note-*`, `--finalist-*`               | colore di ogni taglio di banconota             |
| 12      | `--radius-*`, `--border-*`               | raggi e spessori                               |
| 13      | `--shadow-*`                             | ombre                                          |
| 14      | `--motion-*`, `--ease-*`                 | durate e curve delle animazioni                |
| 15      | `--space-*`, `--layout-*`, `--measure-*` | spazi, larghezze, misure di lettura            |

### Ritocchi tipici

**Tutti i testi più grandi o più piccoli in un colpo solo** — c'è una manopola
globale in cima alla sezione 2:

```css
--font-scale: 1; /* 1.1 = tutto il 10% più grande */
```

**Solo i sottotitoli / occhielli** (`FINALISTA A · CULTURA EUROPEA`,
`LA TERZA SERIE`, `APPROFONDIMENTO`, `LIRA ITALIANA`): sono i token `--fs-label*`
della sezione 2d.

**Solo il testo corrente** (`Scegli un anno, apri il portafoglio…`,
`I sei tagli della nuova serie…`): sono i token `--fs-body*` della sezione 2c.

**Velocità delle banconote in hover**: `--motion-note-hover` (salita) e
`--motion-note-hover-out` (rientro), sezione 14. Il volo dentro e fuori dal
portafoglio è invece `--motion-note-flight` ed è indipendente: sono due
trasformazioni su due elementi diversi, così si regolano separatamente.

### Cosa NON è tokenizzato, e perché

- **Coordinate e geometrie**: `left`/`top` delle banconote nel portafoglio,
  path e `viewBox` degli SVG. Sono disegno, non decisioni di stile.
- **Opacità interne agli SVG** (`opacity: "0.2"` e simili): sono ombreggiature
  del disegno, non la gerarchia del testo.
- **Utility Tailwind in `style.css`** (righe ~324–985): output del compilatore,
  di fatto codice morto — la pagina usa solo `modal-overlay`, `flip-card*`,
  `section-fade`, `relative size-full`, `absolute block inset-0 size-full`.

## Cosa aspettarsi da `js/app.js`

È il **risultato di una compilazione**, non il sorgente originale: la pagina è
un'applicazione React e il file contiene sia la libreria React (fino a circa
riga 12.600) sia il codice della pagina (da lì in poi). Due conseguenze
pratiche:

- I nomi di variabili e funzioni sono accorciati dal minificatore (`ze`, `$e`,
  `_ac2`…), quindi non sono parlanti.
- Il markup non è HTML né JSX ma chiamate `(0, x.jsx)("div", { style: {...},
children: [...] })`. Si modifica senza problemi — testi, spaziature e token
  sono tutti lì in chiaro e leggibili — ma la forma è quella.

Per orientarsi, i punti utili si trovano cercando il testo italiano: per
esempio `I sei tagli`, `scomposti`, `Approfondimento`, `Come si decide`.

## Rapporto con gli altri file

`../Datastory_v1.html` è una versione **più vecchia** in file unico: non riflette
le modifiche fatte qui.

La cartella `../updates_tutku` contiene il progetto React con il vero sorgente JSX,
ma di un ramo più vecchio: non corrisponde a questa pagina.

## Punto aperto: le banconote tagliate sotto i ~1.420 px

Nella sezione del portafoglio le banconote sono posizionate in assoluto a
coordinate fisse (`left` da 340 px in poi, larghe 260 px): l'ultima arriva a
circa 1.350 px dal bordo sinistro. Il layout mobile alternativo entra in gioco
solo sotto i 640 px, quindi **fra 640 px e ~1.420 px di finestra le banconote di
destra finiscono fuori schermo** e vengono tagliate (`main` ha `overflow-x:
clip`, quindi non compare nemmeno una barra di scorrimento). A 1.024 px, per
esempio, se ne vedono meno di tre su otto.
