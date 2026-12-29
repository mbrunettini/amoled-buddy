# Istruzioni per lavorare su Buddy

Comunica in italiano. Procedi un passo alla volta, soprattutto con la configurazione dell’ambiente e le prove hardware. Per i comandi Linux usa Vim quando serve un editor. Non presupporre che la precedente conversazione sia accessibile.

## Ripresa

1. Leggi README.md, docs/RIPRESA.md e docs/COMPORTAMENTO.md. Per la scheda consulta docs/HARDWARE.md.
2. Verifica git status e le modifiche locali prima di intervenire. Se il progetto è stato appena estratto potrebbe non avere ancora una cartella .git.
3. Distingui sempre simulatore e firmware. Se la richiesta riguarda un comportamento nuovo, concorda con Matteo le scelte ancora aperte. Se è già definito, implementalo e verificalo.

## Modifiche al simulatore

- Lavora in src/buddy.html. Non modificare direttamente simulator/index.html. Evita di leggere nel contesto AI lunghe stringhe Base64 del file generato.
- Mantieni il singolo HTML portabile, il canvas 480 × 480 e l’esecuzione offline. Non aggiungere dipendenze o richieste di rete senza discuterne la necessità.
- Conserva i segnaposto @@soundData@@ e @@yawnData@@. Il generatore li sostituisce usando i WAV di assets/audio. Non cambiare i campioni senza richiesta.
- Conserva i comportamenti approvati, incluse le eccezioni ai tap durante sonno e rabbia. Verifica gli effetti su pausa, timer ed eventi concorrenti.
- Aggiorna i test, la versione visibile e la documentazione quando cambia il comportamento. Mantieni docs/RIPRESA.md breve e aggiornato con decisioni e verifiche effettive.
- Esegui node tools/build.mjs, node tools/build.mjs --check e node tests/states.mjs. Includi il file rigenerato nelle modifiche. I test automatici non verificano percezione visiva, suono reale o scheda.
- Riporta file modificati, controlli superati, limiti e come provare la modifica. Non pubblicare né eseguire push senza richiesta.

## Hardware

Non installare strumenti sul PC aziendale. Per il porting usare il PC personale con Ubuntu nativo. Evitare scritture sulla flash prima del backup integrale verificato. Non inserire nel repository dump, credenziali, chiavi o configurazioni personali. Segnalare le incognite hardware anziché inventare pin o versioni.
