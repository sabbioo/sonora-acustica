## 0.7 — Cerchio unitario e sintesi additiva

- Aggiunto un esploratore interattivo del cerchio unitario con identità fondamentale, periodicità, simmetrie rispetto agli assi e all’origine, addizione, sottrazione, duplicazione e prostaferesi per somma e differenza di seni.
- Selezione degli angoli in gradi o radianti, trascinamento dei punti sul cerchio, disegno aggiornato e spiegazioni geometriche e algebriche con valori numerici.
- Aggiunto un laboratorio di sintesi additiva con fondamentale regolabile, otto parziali configurabili e coefficienti modificabili.
- Preset per sinusoide, dente di sega, onda quadra e onda triangolare.
- Tre rappresentazioni: componenti e somma, forma d’onda risultante e spettro a righe; aggiunto ascolto del segnale generato nel browser.
- Nessuna dipendenza esterna aggiunta; nessun accesso al microfono.

# Registro delle modifiche

## 0.8 — Prostaferesi spiegata e sintesi estesa

- Portato il limite del laboratorio di sintesi additiva da 8 a 24 armoniche configurabili.
- Aggiunta una protezione di frequenza: le componenti superiori a 18 kHz o al 45% della frequenza di campionamento restano visibili ma non vengono riprodotte.
- Mantenuta la normalizzazione del segnale prima dell'ascolto per evitare clipping quando si sommano molte componenti.
- Corretto il disegno della prostaferesi: nella somma viene rappresentata l'ordinata del punto medio della corda; nella differenza viene mostrata la differenza orientata delle ordinate dei due punti.
- Reso esplicito il caso cos(b) < 0: il punto medio può trovarsi sul prolungamento opposto della direzione media; la proiezione è con segno, la lunghezza OM è |cos(b)|.
- Aggiunta una trattazione completa della prostaferesi basata sulla dispensa: semisomma e semidifferenza, costruzione geometrica, dimostrazione algebrica, differenza di seni, legame con la duplicazione ed esempio svolto.


## 0.6 — Registrazioni reali, teoria estesa e formulario adattivo

- Aggiunte sei registrazioni reali del sottoinsieme ESC-10 del dataset ESC-50: abbaio, pioggia, orologio, fuoco, elicottero e motosega.
- Aggiunta l'anteprima della sorgente e l'attribuzione della registrazione originale; i campioni sono caricati su richiesta da GitHub tramite CDN.
- Distinto il modello semplificato usato per propagare un file già registrato: la simulazione applica ritardo e attenuazione ideali, ma non ricostruisce sorgente, direttività o ambiente originali.
- Ampliate tutte le 25 schede teoriche con spiegazioni ed esempi, mantenendo la struttura delle quattro lezioni.
- Adattate le formule lunghe alla larghezza delle schede del formulario e disposto la relazione di prostaferesi su due righe.
- Aggiornata la documentazione con attribuzioni e licenze dei campioni audio.

## 0.5 — Spiegazioni più esplicite nel laboratorio microfoni

- Aggiunti esempi espliciti sul rapporto tra fase della fondamentale e fase delle armoniche: 180° sulla fondamentale corrispondono a 360° sulla seconda e 540° sulla terza.
- Nel modello di rumore il laboratorio confronta lo sfasamento di due frequenze di riferimento, chiarendo perché non esiste una fase globale unica.
- Dal laboratorio microfoni si può tornare sia alla lezione 02 (lunghezza d’onda e propagazione) sia alla lezione 03 (fase e ritardo).

## 0.4 — Collegamento tra schede teoriche e laboratori

- Aggiunta una spiegazione numerica del risultato atteso nel laboratorio microfoni: ampiezza risultante per il tono puro, sfasamento delle armoniche e relazione fase-frequenza per il rumore.
- Riorganizzato il menu della sorgente con nomi più concreti: generatore sinusoidale, corda vibrante e sorgente di rumore.
- Separato il catalogo dei modelli di sorgente dalla logica generale del laboratorio, così da poter aggiungere ulteriori sorgenti in seguito.
- Aggiunti collegamenti diretti dalle schede teoriche ai laboratori e pulsanti di ritorno dai laboratori alla teoria corrispondente.
- Aggiornata l'etichetta del grafico temporale per distinguere i tre periodi dal campione di rumore di 12 ms.

## 0.3 — Ripasso completo e spiegazioni dei laboratori

- Aggiunte spiegazioni dinamiche del risultato atteso nel laboratorio di fase: in fase, quadratura, opposizione e sfasamento intermedio.
- Aggiunta spiegazione dinamica dei battimenti: frequenze uguali, pulsazione, periodo dell'inviluppo e frequenza media.
- Esteso il laboratorio microfoni con tre modelli di segnale selezionabili: tono puro, suono armonico complesso e rumore a banda larga.
- Il grafico e l'audio del laboratorio microfoni usano il modello di sorgente selezionato e i tempi di propagazione dei due percorsi.
- Aggiunte spiegazioni contestuali per ciascun tipo di segnale, con distinzione tra fase della fondamentale, fase delle armoniche e assenza di una fase globale per il rumore.
- Il risultato della somma nel laboratorio microfoni è riportato come valore efficace stimato numericamente.
- Sostituita la pagina di ripasso con 25 schede teoriche organizzate per le quattro lezioni.
- Aggiunti filtri per ripassare tutte le lezioni o un singolo modulo.
- Estesa la banca delle domande e collegata al filtro selezionato.
- Ampliato il formulario con conteggio dei cicli, frequenza media, periodo dei battimenti, inviluppo e somma di due sinusoidi.
- Aggiornata la documentazione con ipotesi, limiti e riferimenti ai materiali didattici.

## 0.2 — Laboratorio microfoni e revisione dell'interfaccia

- Aggiunto il laboratorio di posizionamento con sorgente fissa e due microfoni trascinabili.
- Aggiunti i controlli x/y per ciascun microfono e tre preset geometrici: stessa distanza, differenza di percorso λ/4 e λ/2.
- Aggiunti i calcoli di distanza, lunghezza d'onda, differenza di percorso, ritardo, fase relativa e pressione stimata.
- Aggiunti i grafici dei segnali ricevuti e della loro somma.
- Aggiunto l'ascolto sintetizzato di MIC 1, MIC 2 e della somma.
- Aggiunte domande di ripasso relative al laboratorio.
- Semplificati alcuni testi e ridotti gradienti, decorazioni e ombre.
- Sistemata la navigazione per schermi stretti.

## 0.1 — Prima versione

- Percorso delle prime quattro lezioni.
- Laboratorio di fase.
- Laboratorio dei battimenti.
- Ripasso a scelta multipla e formulario.

## Preparazione alla pubblicazione

- Rimossi i riferimenti a persone specifiche dai metadati e dall'interfaccia.
- Resa generica la chiave di archiviazione locale dei progressi.
- Aggiornata la documentazione per l'uso e la pubblicazione come progetto didattico autonomo.
