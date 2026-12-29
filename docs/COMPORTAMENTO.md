# Comportamento di Buddy 1.10

Il simulatore rappresenta due occhi su sfondo nero, senza bocca. Il colore di base è arancione #FF9500. I cuori usano sempre #FF3030. Arrotondamento regolabile dal 25 al 75%, predefinito 50%. I parametri iniziali sono definiti in params dentro src/buddy.html.

## Eventi e priorità

| Evento | Comportamento atteso |
| --- | --- |
| Mouse senza pulsanti | Nessun inseguimento o azzeramento dell’inattività. Restano i movimenti autonomi. |
| Tocco singolo | Sguardo verso il punto per 1,5 s configurabili |
| Doppio tocco entro 350 ms | Cuori rossi pulsanti per 1,5 s, poi ripristino del colore |
| Spostamento oltre 6 pixel CSS durante la pressione | Inseguimento fino al rilascio. Fermarsi dopo aver trascinato non attiva il sonno. |
| Pressione ferma per 1 s | Sonno manuale |
| Primo scuotimento | Vibrazione e spirali per circa 4 s |
| Secondo scuotimento entro 10 s | Rabbia per 5 s con tremolio e colore invariato |
| Altri scuotimenti durante la rabbia | Aggiungono ogni volta la durata configurata alla scadenza |
| Tocco durante la rabbia | Ritorno neutro e azzeramento della sequenza |
| Rotazione | Sguardo laterale 250 ms, rotazione solidale di 90° in 700 ms, attesa 400 ms, compensazione in 500 ms e centratura in 300 ms |
| Inattività | Sonnolenza dopo 30 s, sonno dopo altri 10 s |
| Sonno | Occhi chiusi, respirazione, Z animate sopra l’occhio destro e russare ciclico. Rotazione e scuotimento disabilitati. |
| Tocco durante il sonno | Interrompe il russare. Sbadiglio e apertura lenta di 1,6 s, due battiti, ritorno neutro entro 2,5 s. |

La curiosità e la sorpresa sono disponibili dal pannello. Curioso alterna per un secondo ciascuna la posa normale e quella specchiata. Sorpreso antepone un secondo a occhi spalancati. Il risveglio ha una sequenza separata. Il battito spontaneo varia tra 2 e 6 secondi. L’occhiolino è un comando manuale.

## Prove manuali prima di una versione

- Apri il file generato offline. Prova il trascinamento su mouse e touch, anche dopo una rotazione. Lascia fermo il dito dopo il trascinamento per oltre un secondo.
- Imposta un colore diverso, attiva i cuori e controlla che torni il colore scelto. Ripeti la prova con rabbia e verifica il tremolio.
- Esegui una rotazione per verso. Guarda il riferimento sulla cornice per controllare il ritardo degli occhi.
- Premi Addormenta Buddy. Ascolta tre cicli, cambia volume, prova silenziamento e pausa, poi risveglialo. Verifica assenza di sovrapposizioni e due battiti anche con il battito casuale disattivato.
- Riduci le soglie di inattività e ripeti il ciclo automatico. Ripristina i parametri.

Il browser può richiedere un gesto per avviare l’audio. La durata del respiro modifica playbackRate del russare, quindi può variarne anche l’intonazione. Lo sbadiglio resta indipendente.
