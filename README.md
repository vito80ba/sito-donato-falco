# donatofalco.it

Sito di Donato Falco, direttore e compositore di Bari: [www.donatofalco.it](https://www.donatofalco.it/).

Una pagina unica in quattro lingue (`/`, `/en/`, `/fr/`, `/de/`) che si apre sull'ascolto di "Salve, Mater misericordiae". È fatta con Jekyll, senza plugin, e pubblicata con GitHub Pages.

## Modificare i contenuti

Quasi tutto si cambia nei file di `_data/`, anche dal sito di GitHub (matita "Edit").

| Cosa | Dove |
| --- | --- |
| Biografia, studi, testo su Anima Mundi, menu, pulsanti | `_data/testi.yml` |
| Repertorio | `_data/repertorio.yml` |
| Altri premi e segnalazioni | `_data/premi.yml` |
| Concerti, festival, incarichi, giurie, didattica | `_data/attivita.yml` |
| Musica, dischi, libri e saggi | `_data/pubblicazioni.yml` |
| Galleria | `_data/immagini.yml` |
| Spartiti, seminari di direzione, email, link a Spotify e simili | `_includes/pagina.html` |
| Titolo e descrizione per Google | `index.html`, `en/index.html`, `fr/index.html`, `de/index.html` |

### Aggiungere una voce

Copia una riga vicina e cambiala, mantenendo rientri e virgolette. Per esempio, in `attivita.yml`:

```yaml
    - {anno: "2027", testo: "Testo in italiano", en: "English text", fr: "Texte français", de: "Deutscher Text"}
```

Le traduzioni sono facoltative: se ne manca una, in quella lingua compare l'italiano. Le voci appaiono nell'ordine del file, dalla più recente.

Nel repertorio gli autori sono in ordine alfabetico e `tipo` indica il filtro: `s` sinfonico e cameristico, `c` sinfonico-corale, `m` maestro del coro.

### Aggiungere una foto

1. Metti l'originale in `risorse/immagini/nome.jpeg`.
2. Metti una copia larga circa 1000 pixel in `assets/img/nome.jpg`.
3. Aggiungi una riga in `_data/immagini.yml` con `file: nome`, senza estensione.

### Aggiungere uno spartito

1. Metti il PDF in `risorse/pdf/`.
2. Metti un'immagine della prima pagina in `assets/img/`, larga 760 pixel.
3. In `_includes/pagina.html` copia uno dei blocchi `<a class="foglio">`.
4. Aggiungi la nota sotto il titolo in `_data/testi.yml`, nelle quattro lingue.

## Pubblicare

Ogni modifica che arriva su `master` va online da sola, di solito in un paio di minuti.

Per andare sul sicuro, lavora su un ramo e apri una pull request: GitHub controlla che il sito si compili, senza pubblicarlo. Se il controllo è verde, il merge lo mette online. Il pulsante "Revert" della pull request prepara il ritorno alla versione precedente.

## Vedere il sito sul proprio computer

Con Ruby installato:

```sh
gem install jekyll -v 3.10.0
jekyll serve
```

Poi apri <http://localhost:4000>. Se manca `webrick`, installalo con `gem install webrick`.

## Per chi sviluppa

Struttura, regole e verifiche sono in [AGENTS.md](AGENTS.md). Le ragioni delle scelte sono in [docs/progetto.md](docs/progetto.md).

I contenuti testuali e musicali sono coperti dal diritto d'autore.
