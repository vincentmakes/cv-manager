# Modifica dei contenuti

## Profilo / Intestazione

Fate clic sull'**icona di modifica** nella sezione intestazione. Potete impostare:

- **Nome** e **Iniziali** (mostrate nel cerchio avatar se non è stata caricata una foto)
- **Titolo** (il vostro ruolo/posizione principale)
- **Sottotitolo** (contesto aggiuntivo, ad es. reparto o specializzazione)
- **Biografia** (riassunto professionale — le interruzioni di riga vengono preservate)
- **Sede**
- **Email**, **Telefono**, **LinkedIn** (mostrati come badge di contatto)
- **Lingue** (lingue parlate, ad es. "Inglese, Francese, Tedesco" — mostrate come badge con icona del globo)

## Testo in grassetto

In qualsiasi campo di testo lungo — **Biografia**, **Riassunto** e **Punti salienti** dell'esperienza, **Descrizione** dell'istruzione, **Descrizione** dei progetti e descrizioni nelle sezioni personalizzate — potete evidenziare le parole racchiudendole tra due asterischi.

- Digitate `**tempo reale**` → visualizzato come **tempo reale**
- Funziona sulla stessa riga; un `**` senza `**` di chiusura rimane come testo letterale
- Viene reso nell'anteprima admin, sul sito pubblico e nell'export PDF ATS (come vero grassetto, non come asterischi)
- L'esportazione **ATS testo semplice** e le meta-descrizioni SEO rimuovono gli asterischi, in modo che non compaiano mai nelle anteprime di ricerca o nei parser ATS

!!! tip
    Usate il grassetto con parsimonia — una o due frasi evidenziate per punto elenco attirano l'attenzione sull'essenziale. Troppo grassetto annacqua il segnale.

## Foto profilo

Nella finestra di modifica del profilo, potete caricare una foto profilo (JPEG, PNG o WebP). L'immagine sostituisce il cerchio con le iniziali. Per rimuoverla, utilizzate l'opzione di eliminazione nella stessa finestra.

## Badge "Open to Work"

Mostrate un badge verde "Open to Work" sul vostro CV pubblico per segnalare la vostra disponibilità ai recruiter:

1. Fate clic sull'**icona di modifica** nell'intestazione per aprire l'editor del profilo
2. Trovate l'interruttore **Open to Work**
3. Attivatelo e salvate

Il badge appare come un overlay circolare sulla vostra foto profilo (o accanto al vostro avatar se non è impostata una foto). È visibile sul sito pubblico ma **nascosto nell'esportazione stampa/PDF**.

## Esperienze lavorative

Ogni voce di esperienza include:

- **Titolo professionale** e **Nome dell'azienda**
- **Data di inizio** e **Data di fine** (lasciate la data di fine vuota per le posizioni attuali — viene mostrato "Presente")
- **Sede** e **Codice paese** (codice a 2 lettere come `us`, `ch`, `fr` — utilizzato per le icone delle bandiere sulla timeline)
- **Punti salienti** — elenco puntato con le vostre realizzazioni (uno per riga)

## Loghi aziendali

Ogni voce di esperienza può avere un **logo aziendale**. I loghi appaiono sulla timeline come immagini al posto dei semplici nomi delle aziende.

### Caricamento di un logo

1. Modificate una voce di esperienza
2. Nella sezione **Logo aziendale**, fate clic su **Scegli immagine** per caricare un file (JPEG, PNG o WebP, max 5MB)
3. Un'immagine quadrata di piccole dimensioni funziona meglio

### Riutilizzo dei loghi

Fate clic su **Usa esistente** per aprire la griglia di selezione dei loghi, che mostra tutti i loghi caricati in precedenza. Fate clic su uno per riutilizzarlo — in questo modo evitate di caricare lo stesso logo più volte.

### Compilazione automatica

Quando digitate il nome di un'azienda che ha già un logo (da un'esperienza corrente o salvata), il logo viene compilato automaticamente. Questo funziona anche tra diversi dataset.

### Propagazione globale

Quando viene impostato un logo, appare un interruttore: **"Sincronizza il logo su tutte le esperienze di [Azienda]"**. Quando attivato:

- Il logo viene applicato a **tutte** le esperienze con lo stesso nome aziendale — incluse quelle nei dataset salvati
- Le future esperienze per la stessa azienda erediteranno automaticamente il logo
- La disattivazione **non** rimuove i loghi già applicati — interrompe solo la propagazione automatica futura

### Rimozione di un logo

Fate clic sul pulsante **Rimuovi** nella sezione logo per scollegare un logo da un'esperienza. Il file viene mantenuto su disco per il riutilizzo. Per eliminare definitivamente un file logo non utilizzato, aprite il selettore loghi e fate clic sul pulsante elimina su qualsiasi logo non in uso.

## Certificazioni

Ogni certificazione ha un **nome**, un **ente certificatore**, una **data di rilascio** e, opzionalmente, una **data di scadenza** e un **ID credenziale**. Quando entrambe le date sono impostate, la scheda mostra il periodo di validità (ad es. *01/2023 - 01/2026*); senza data di scadenza viene mostrata solo la data di rilascio.

## Formazione

Ogni voce ha un **titolo/laurea**, un **istituto**, **date di inizio/fine** e una **descrizione** opzionale.

## Loghi degli istituti

Le voci di formazione possono avere un **logo dell'istituto**, proprio come i loghi aziendali per le esperienze lavorative.

### Caricamento di un logo

1. Modificate una voce di formazione
2. Nella sezione **Logo dell'istituto**, fate clic su **Scegli immagine** per caricare un file (JPEG, PNG o WebP, max 5MB)
3. Un'immagine quadrata di piccole dimensioni funziona meglio

### Riutilizzo dei loghi

Fate clic su **Usa esistente** per aprire la griglia di selezione dei loghi, che mostra tutti i loghi caricati in precedenza (inclusi i loghi aziendali). Fate clic su uno per riutilizzarlo.

### Propagazione globale

Quando viene impostato un logo, appare un interruttore: **"Sincronizza il logo su tutte le voci di formazione di [Istituto]"**. Quando attivato, il logo viene applicato a tutte le voci di formazione con lo stesso nome di istituto — incluse quelle nei dataset salvati.

### Rimozione di un logo

Fate clic sul pulsante **Rimuovi** nella sezione logo per scollegare un logo da una voce di formazione.

## Competenze

Le competenze sono organizzate in **categorie** (ad es. "Linguaggi di programmazione", "Strumenti e piattaforme"). Ogni categoria contiene etichette di singole competenze. Le categorie possono avere un'**icona** selezionata da un elenco predefinito: code, server, database, cloud, settings, users, briefcase, cpu, layers o default. Se non viene scelta alcuna icona, il sistema ne rileva automaticamente una in base al nome della categoria (ad es. una categoria chiamata "Programming" ottiene automaticamente l'icona code).

## Progetti

Ogni progetto ha un **titolo**, una **descrizione**, le **tecnologie** (mostrate come etichette) e un **link esterno** opzionale. I progetti possono inoltre avere una **data di inizio** e una **data di fine** opzionali, mostrate sotto il titolo come per le esperienze lavorative. Lasciate vuota la data di fine per un progetto in corso, che verrà mostrato come *04/2023 - Presente*; lasciate vuote entrambe per non mostrare date.

## Visibilità degli elementi

Ogni singolo elemento (esperienza, certificazione, voce di formazione, ecc.) ha un **interruttore di visibilità**. Gli elementi nascosti vengono esclusi dalla stampa/PDF e dalla vista pubblica, ma restano nell'admin per un utilizzo futuro.

## Riordinamento tramite trascinamento

Nella maggior parte delle sezioni, gli elementi possono essere riordinati trascinandoli. L'ordine viene salvato automaticamente.
