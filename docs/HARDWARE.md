# Dal simulatore alla scheda

Destinazione Waveshare ESP32-C6-Touch-AMOLED-2.16. Lo sviluppo hardware è ancora da iniziare. I controlli virtuali non leggono dati reali dell’IMU.

1. **Base individuata.** [Repository Waveshare](https://github.com/waveshareteam/ESP32-C6-Touch-AMOLED-2.16) e [guida ESP-IDF](https://docs.waveshare.com/ESP32-C6-Touch-AMOLED-2.16/ESP-IDF). Candidati 09_LVGL_V9_Test per il display e 07_Audio_Test per l’audio. Nessun sorgente esterno è incluso nello ZIP.
2. **Prossima fase.** Sul PC personale Ubuntu nativo verificare release, Python e strumenti esistenti. Obiettivo VS Code, ESP-IDF 5.5.2, target esp32c6, C/C++ e LVGL 9. Verificare compatibilità e licenze prima delle installazioni. Registrare la revisione degli esempi utilizzata. Nessun intervento sul PC aziendale.
3. **Backup prima di scrivere.** Identificare porta, modello e dimensione effettiva della flash, verificare protezioni e condizioni di ripristino. Leggere la flash completa, verificare dimensione e hash con una seconda lettura. Conservare dump e informazioni di ripristino sul NAS fuori dal repository. Se le protezioni impediscono la verifica, fermarsi prima del flash.
4. **Prova della base.** Solo dopo il backup verificato, compilare e provare l’esempio grafico originale. Verificare separatamente display, touch, audio e IMU prima di integrarli.
5. **Porting incrementale.** Separare eventi, stato, animazione, audio e driver. Riprodurre il comportamento documentato con timer non bloccanti. Misurare RAM, flash e frequenza di aggiornamento. Valutare buffer parziali, conversione audio e lettura a blocchi in base ai risultati.

La rotazione del simulatore ha un inizio noto grazie ai pulsanti. Su hardware misurare gli eventi reali prima di decidere soglie, isteresi e tempi. Un singolo scuotimento fisico deve generare un solo evento logico.
