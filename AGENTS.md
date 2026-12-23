# Istruzioni per gli agenti

Sito personale di Donato Falco, direttore e compositore. Chi lo mantiene parla italiano: rispondi, scrivi commit e nomina file, classi e variabili in italiano, come nel resto del codice. La guida per aggiornare i contenuti è in `README.md`, le ragioni delle scelte in `docs/progetto.md`.

## Regole

- **`master` è il sito online.** Ogni push lo pubblica. Lavora su un ramo con una pull request, e fai il merge solo se il proprietario lo chiede.
- **Non inventare fatti.** Date, premi, incarichi ed esecutori riguardano una persona reale: usa solo ciò che è già nel repository, ciò che fornisce il proprietario o una fonte citata. Nel dubbio chiedi.
- **Quattro lingue insieme.** Chi tocca un testo italiano aggiorna anche `en`, `fr` e `de`, e segnala nella pull request le traduzioni da far rileggere.
- **Nessun plugin, framework, CDN o statistiche.** Font, stile e script stanno nel repository. Così il sito non dipende da nulla e non richiede banner per i cookie.
- **I vecchi indirizzi devono funzionare.** `contatti.html`, `download.html`, `immagini.html`, `tags.html` e `search.html` rimandano alle sezioni. Non spostare i file in `risorse/`: altri siti possono avere link diretti.

## Struttura

```
index.html, en/ fr/ de/index.html   solo intestazione, poi {% include pagina.html %}
_includes/pagina.html               tutta la pagina, comune alle quattro lingue
_includes/voci.html                 elenco "anno, testo"
_includes/onda.svg                  grafico del brano, generato
_layouts/base.html                  <head>, hreflang, anteprima per i social
_layouts/rimando.html               rimandi dai vecchi indirizzi
_data/testi.yml                     testi fissi, un blocco per lingua con le stesse chiavi
_data/lingue.yml                    lingue del selettore
_data/*.yml                         contenuti, con le traduzioni nella stessa voce
assets/css/stile.css                stile, un blocco per sezione
assets/js/sito.js                   menu, cambio lingua, lettore, filtro, galleria
risorse/                            originali: mp3, pdf, foto
strumenti/onda.py                   rigenera onda.svg
```

## Come funziona

- **Intestazione delle pagine:** `lingua` sceglie i testi, `percorso` è l'indirizzo dalla radice (`"en/"`), `radice` è il prefisso relativo (`""` oppure `"../"`).
- **Variabili in `pagina.html`:** `l` è la lingua, `t` i testi di quella lingua, `r` la radice. Ogni file locale va scritto come `{{ r }}assets/...` o `{{ r }}risorse/...`: senza `r` si rompe nelle lingue diverse dall'italiano.
- **Contenuti tradotti:** `{{ v[l] | default: v.testo }}`. L'italiano sta in `testo`, `titolo` o `autore`. In `premi.yml` il luogo è `dove`, con `dove_en`, `dove_fr` e `dove_de`.
- **`testi.yml` non ha ripiego:** una chiave mancante lascia un vuoto nella pagina. Aggiungila in tutte e quattro le lingue.
- **Testi usati dallo script:** arrivano da attributi `data-*` in `pagina.html`. Non scrivere testi in una lingua dentro `sito.js`.
- **Ancore:** gli `id` delle sezioni sono in italiano in ogni lingua. Li usano menu, cambio lingua e vecchi indirizzi.
- **Senza JavaScript** i contenuti devono restare leggibili.

GitHub compila con Jekyll 3.10 e Liquid 4: niente sintassi più recente.

## Contenuti

- Apostrofi tipografici (`’`). Virgolette: `“ ”` in italiano e inglese, `« »` con spazio unificatore in francese, `„ “` in tedesco.
- Spazio unificatore fra sigla e numero (`K 622`, `n. 5`). In tedesco il catalogo di Mozart è `KV`.
- Tonalità nella forma di ogni lingua: Si minore, B minor, si mineur, h-Moll.
- Restano in originale i titoli di saggi e dischi, in `<cite>`, e i nomi di cori, editori e istituti.
- Racchiudi i valori YAML fra virgolette doppie: molti contengono virgole o due punti.

Valori già corretti rispetto al vecchio sito e approvati dal proprietario, da non riportare indietro: 1989 (corsi A.I.M.C.), 1974 (*La scelta dello strumento*), K 339 (*Vesperae solennes de confessore*), Edizioni Paoline (*Alleluia*). L’mp3 di *Salve, Mater misericordiae* è accorciato dei primi 4 secondi, vuoti, su richiesta del proprietario. Il link alla rivista Amadeus è stato tolto perché porta a un sito estraneo.

## Stile

- Colori nelle variabili in cima a `stile.css`: marroni e ottone dalle foto della Cattedrale di Pisa, petrolio dal vecchio sito. Le fasce chiare e scure riprendono i marmi del Duomo.
- Bodoni Moda solo per titoli e nomi, Alegreya Sans per il resto. I tratti sottili di Bodoni non reggono in piccolo: l'email è in Alegreya perché "49" si leggeva male.
- L'elemento forte è il grafico del brano. Il resto resta sobrio: niente schede con ombre, sfumature o animazioni all'ingresso.
- Soglie: 1239 px (menu a scomparsa), 760 px (una colonna), 374 px (telefoni piccoli).

## Operazioni frequenti

**Cambiare il brano in apertura**
1. Metti l'mp3 in `risorse/mp3/`, senza togliere quello attuale.
2. Esegui `python3 strumenti/onda.py risorse/mp3/nome.mp3`, che stampa anche la durata.
3. In `pagina.html` aggiorna titolo (anche nella barra in basso), i due riferimenti all'mp3, `max` del cursore e durata visibile.
4. In `sito.js` aggiorna `DURATA` e il testo `11:24`.
5. In `testi.yml` aggiorna `play` e `premio_brano`; nelle quattro pagine `index.html` aggiorna `descrizione`.

**Aggiungere una lingua**
1. Una riga in `lingue.yml` e un blocco completo in `testi.yml`.
2. Una cartella con `index.html`, copiato da `en/`.
3. Le traduzioni nei file di `_data/` e una riga in `404.html`.
4. Controlla che la testata non si affolli a 1240 e a 320 px.

## Verifica

Non ci sono test automatici. Prima di dichiarare finito un lavoro:

1. La compilazione passa: `jekyll build`, oppure il controllo "Build Jekyll site" sulla pull request.
2. Le quattro lingue si vedono bene a 1440, 820, 390 e 320 px, senza scorrimento orizzontale. Il tedesco ha le parole più lunghe: guarda soprattutto i titoli.
3. Funzionano lettore, cursore, filtro, menu, galleria e cambio lingua, senza errori in console.
4. `/download.html` porta a `/#spartiti`.

Con Playwright, `click()` sul selettore di lingua fa scorrere la pagina prima del clic e altera la sezione rilevata: usa `mouse.click(x, y)`.

Se cambi struttura, regole o procedure, aggiorna questo file e `README.md` nella stessa pull request.
