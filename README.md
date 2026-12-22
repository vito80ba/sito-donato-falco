# donatofalco.it

Sito di Donato Falco, direttore e compositore. Jekyll su GitHub Pages: ogni push su `master` va online.

## Aggiornare i contenuti

I testi delle liste stanno in `_data/`:

| File | Contenuto |
| --- | --- |
| `repertorio.yml` | Repertorio per autore. `tipo`: `s` sinfonico e cameristico, `c` sinfonico-corale, `m` maestro del coro |
| `premi.yml` | Premi e segnalazioni (Anima Mundi 2016 è in `testi.yml`) |
| `attivita.yml` | Concerti, festival, incarichi, giurie, didattica |
| `pubblicazioni.yml` | Musica, dischi, libri e saggi |
| `immagini.yml` | Galleria: `file` è il nome senza estensione |

Le voci hanno il testo italiano in `titolo` o `testo` e le traduzioni in `en`, `fr`, `de`. Se una traduzione manca, compare l’italiano.

Biografia, etichette e testi fissi nelle quattro lingue sono in `testi.yml`; la struttura della pagina è in `_includes/pagina.html`. Titolo e descrizione per i motori di ricerca sono in `index.html`, `en/index.html`, `fr/index.html` e `de/index.html`.

Per una foto nuova: originale in `risorse/immagini/nome.jpeg`, versione per la pagina in `assets/img/nome.jpg` (circa 1000 px).

`_includes/onda.svg` è il profilo sonoro reale di "Salve, Mater misericordiae": se cambia il brano va rigenerato, insieme alla durata in `_includes/pagina.html` e `assets/js/sito.js`.

Le vecchie pagine (`contatti.html`, `download.html`, `immagini.html`...) rimandano alla sezione corrispondente.
