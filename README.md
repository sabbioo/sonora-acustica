# SONORA — Laboratorio interattivo di acustica

Versione **0.8** di un ambiente interattivo per lo studio dell’acustica. Il percorso comprende il ripasso delle prime quattro lezioni, laboratori interattivi e un nuovo modulo pratico collegato alla Lezione 05. Schede teoriche, simulazioni e autoverifica sono pensate per essere consultate insieme. Le schede teoriche pertinenti aprono direttamente i laboratori collegati; da ogni laboratorio si può tornare alla sezione teorica corrispondente. Ogni laboratorio descrive il risultato atteso e le condizioni del modello.


## Materiali didattici inclusi nel ripasso

Le schede seguono i contenuti dei materiali di studio allegati:

1. **Lezione 01 — Che cos'è il suono?**: sorgente, propagazione, ricezione, onde meccaniche, compressioni e rarefazioni, grafico temporale, frequenza, ampiezza, timbro e microfono come trasduttore.
2. **Lezione 02 — Le caratteristiche di un'onda sonora**: ciclo, periodo, frequenza, descrizione nel tempo e nello spazio, lunghezza d'onda, velocità, diffrazione, fase, sovrapposizione, onde complesse, armoniche, parziali e monocordo.
3. **Lezione 03 — La fase e l'interazione tra le onde**: cerchio di fase, gradi e radianti, funzione sinusoidale, pulsazione, fase iniziale e istantanea, ritardo, differenza di percorso, sovrapposizione e interferenza.
4. **Lezione 04 — Interferenza e battimenti**: frequenze uguali e differenti, formula di prostaferesi, frequenza media, inviluppo, frequenza e periodo dei battimenti, accordatura e collegamento ai microfoni e all'effetto pettine.

## Struttura

```text
sonora-acustica/
├── index.html
├── styles.css
├── app.js
├── README.md
├── CHANGELOG.md
├── .nojekyll
├── start-local.sh
└── assets/
    └── sonora-mark.svg
```


## Registrazioni reali e attribuzioni (v0.6)

I campioni selezionati provengono dal sottoinsieme ESC-10 del dataset ESC-50 di Karol J. Piczak. Il README e il file `LICENSE` del repository indicano che il sottoinsieme ESC-10 è distribuito con licenza Creative Commons Attribution 3.0 Unported (CC BY 3.0). Le singole registrazioni qui usate sono attribuite nei metadati del repository ai rispettivi autori Freesound e riportate come CC0:

| Campione | File ESC-50 | Registrazione originale | Autore / fonte |
|---|---|---|---|
| Abbaio di cane | `1-100032-A-0.wav` | rose_bark.wav | nfrae · Freesound 100032 · CC0 |
| Pioggia | `1-17367-A-10.wav` | unlocki door to mod rain.wav | cognito perceptu · Freesound 17367 · CC0 |
| Orologio | `1-35687-A-38.wav` | Clock-grandfather-ticks & striking once | Bansemer · Freesound 35687 · CC0 |
| Fuoco | `1-17808-A-12.wav` | Foc.WAV | Everard · Freesound 17808 · CC0 |
| Elicottero | `1-172649-A-40.wav` | Small Helicopter Takes Off | senorstudy · Freesound 172649 · CC0 |
| Motosega | `1-116765-A-41.wav` | chainsaw.wav | UncleSigmund · Freesound 116765 · CC0 |

Attribuzione del dataset: Karol J. Piczak, *ESC: Dataset for Environmental Sound Classification*, ACM Multimedia 2015, DOI: 10.1145/2733373.2806390. Repository e licenze: https://github.com/karolpiczak/ESC-50. I file audio sono serviti da jsDelivr a partire dal repository pubblico; non sono copiati nel pacchetto.



<<<<<<< HEAD
## Licenze

SONORA contiene codice e materiali didattici con licenze distinte.
Consulta [LICENSES.md](LICENSES.md) e
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)
per i rispettivi ambiti e le attribuzioni.

