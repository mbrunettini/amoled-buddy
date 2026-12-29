# Buddy · ESP32-C6

Un piccolo compagno da scrivania che si esprime con due occhi su sfondo nero. Segue il dito, si entusiasma, si innervosisce se lo scuoti e si addormenta quando lo lasci tranquillo.

**Stato del progetto** · Simulatore web 1.10 funzionante offline. Il firmware per la scheda è ancora da sviluppare.

## Provalo in un minuto

Apri [simulator/index.html](simulator/index.html) in un browser moderno dopo aver scaricato il progetto. Il file è autonomo e contiene entrambi i suoni. Non servono server, librerie web o connessione a Internet.

1. Fai clic su un lato del display, poi trascina il puntatore tenendo premuto il tasto sinistro.
2. Fai doppio clic per vedere i cuori rossi.
3. Premi **Addormenta Buddy** e poi tocca il display per provare russare e sbadiglio. Se il browser attende un gesto per attivare l’audio, interagisci con la pagina.

Le impostazioni del simulatore valgono per la sessione corrente. Consulta la [mappa delle interazioni](docs/COMPORTAMENTO.md) per tempi e priorità.

## Sviluppo con VS Code

Apri la cartella che contiene questo README. Per continuare con un assistente AI parti dalla [guida alla ripresa](docs/RIPRESA.md). Le decisioni di progetto sono in [AGENTS.md](AGENTS.md).

| Percorso | Funzione |
| --- | --- |
| [src/buddy.html](src/buddy.html) | Sorgente HTML, CSS e JavaScript da modificare. I segnaposto audio richiedono la generazione. |
| [assets/audio](assets/audio) | Due campioni WAV elaborati a partire dai file forniti dall’autore del progetto |
| [simulator/index.html](simulator/index.html) | Versione portabile generata, identica al prototipo Buddy-1.10.html iniziale |
| [tools/build.mjs](tools/build.mjs) | Incorpora i WAV e verifica la sintassi JavaScript |
| [tests/states.mjs](tests/states.mjs) | Test delle interazioni con DOM e orologio simulati |
| [docs/HARDWARE.md](docs/HARDWARE.md) | Scheda, riferimenti e prossimi passi per il firmware |

Per modificare il simulatore usa Node.js 22 o 24. Non sono richiesti pacchetti npm. Dalla radice del progetto esegui in ordine

```sh
node tools/build.mjs
node tools/build.mjs --check
node tests/states.mjs
```

In VS Code puoi anche usare **Ctrl+Maiusc+B** per generare il simulatore e **Esegui attività** per le verifiche. Per avviarlo con F5 seleziona il profilo Edge o Chrome se il browser è installato. Dopo una modifica rigenera il file e ricarica la pagina.

## Hardware previsto

[Waveshare ESP32-C6-Touch-AMOLED-2.16](https://www.waveshare.com/esp32-c6-touch-amoled-2.16.htm), AMOLED touch 480 × 480, IMU e audio. Il simulatore usa Canvas e Web Audio. Il porting previsto in C/C++ con ESP-IDF e LVGL richiederà verifica delle risorse e prove sul dispositivo.

## Licenza 
Il codice sorgente originale di questo progetto è concesso in licenza secondo la [Licenza Apache 2.0](LICENSE).
Vedi [NOTICE](NOTICE) e [Avvisi di terze parti](THIRD_PARTY_NOTICES.md) per ulteriori informazioni sull'attribuzione e sulla licenza. 

## Ringraziamenti 
- [Waveshare](https://www.waveshare.com/) per la scheda di sviluppo e la documentazione hardware.
- [Espressif](https://www.espressif.com/) per la piattaforma ESP32.
- [SoundDino](https://sounddino.com/) per gli effetti sonori.
