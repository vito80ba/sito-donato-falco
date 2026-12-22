# donatofalco.it

Sito di Donato Falco, direttore e compositore. Jekyll su GitHub Pages: ogni push su `master` va online.

## Aggiornare i contenuti

I testi delle liste stanno in `_data/`:

| File | Contenuto |
| --- | --- |
| `repertorio.yml` | Repertorio per autore. `tipo`: `s` sinfonico e cameristico, `c` sinfonico-corale, `m` maestro del coro |
| `premi.yml` | Premi e segnalazioni (Anima Mundi 2016 è in `index.html`) |
| `attivita.yml` | Concerti, festival, incarichi, giurie, didattica |
| `pubblicazioni.yml` | Musica, dischi, libri e saggi |
| `immagini.yml` | Galleria: `file` è il nome senza estensione |

Biografia, spartiti e contatti sono in `index.html`.

Per una foto nuova: originale in `risorse/immagini/nome.jpeg`, versione per la pagina in `assets/img/nome.jpg` (circa 1000 px).

`_includes/onda.svg` è il profilo sonoro reale di "Salve, Mater misericordiae": se cambia il brano va rigenerato, insieme alla durata in `index.html` e `assets/js/sito.js`.

Le vecchie pagine (`contatti.html`, `download.html`, `immagini.html`...) rimandano alla sezione corrispondente.
