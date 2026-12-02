// Esercizio Eventi (versione con le promesse): al caricamento chiediamo i dati con fetch
// e mostriamo gli eventi in evidenza. Rispetto alla versione con XHR cambia SOLO caricaEventi()

// ===== Costanti =====

// Indirizzo dei dati: il file JSON sul nostro GitHub (della "raw" di lezione 6).
// ATTENZIONE: durante l'esame questo link NON sarà utilizzabile (l'accesso a internet è bloccato)
const URL_EVENTI = "https://raw.githubusercontent.com/Postitisnt/TecWebLab26-27/refs/heads/main/Lect6_JSBasics_PT2/raw/eventi.json";

// ===== Funzioni =====

// Crea un <p> con il testo dato (ci serve tante volte, quindi facciamo una funzione)
function creaParagrafo(testo) {
    const p = document.createElement("p");
    p.textContent = testo;
    return p; // un <p> è un elemento di blocco (display: block), quindi ogni blocco (<p></p>) va a capo
}

// Crea il riquadro di UN evento, a partire dal suo oggetto del JSON.
// Il riquadro ha 4 blocchi: titolo e biglietti, orario, luogo, bottone 
function creaEvento(evento) {
    const riquadro = document.createElement("div");
    riquadro.classList.add("evento");

    // 1. Titolo (link alla pagina dell'evento, calcolato dall'id) e biglietti disponibili
    const blocco1 = document.createElement("div");
    const link = document.createElement("a");
    link.href = "articoli/" + evento.id + ".html";  // es. articoli/3.html
    const titolo = document.createElement("h3");
    titolo.textContent = evento.title;
    link.appendChild(titolo);
    blocco1.appendChild(link);
    blocco1.appendChild(creaParagrafo(evento.n_biglietti + " Biglietti disponibili"));
    riquadro.appendChild(blocco1);

    // 2. Data e orario: nel JSON le ore sono senza minuti ("18"), noi aggiungiamo ":00"
    const blocco2 = document.createElement("div");
    blocco2.appendChild(creaParagrafo(evento.time));
    blocco2.appendChild(creaParagrafo(evento.ora_min + ":00 - " + evento.ora_max + ":00"));
    riquadro.appendChild(blocco2);

    // 3. Luogo
    const blocco3 = document.createElement("div");
    blocco3.appendChild(creaParagrafo(evento.place));
    riquadro.appendChild(blocco3);

    // 4. Bottone per i biglietti (ticket-details.html non va creata)
    const blocco4 = document.createElement("div");
    const bottone = document.createElement("a");
    bottone.href = "ticket-details.html";
    bottone.classList.add("bottone");
    bottone.textContent = "Acquista biglietti";
    blocco4.appendChild(bottone);
    riquadro.appendChild(blocco4);

    return riquadro;
}

// Mostra nella pagina gli eventi in evidenza, scorrendo l'array che arriva dal JSON
function mostraEventi(eventi) {
    const elenco = document.querySelector(".elenco");
    // for...of: a ogni giro "evento" è il prossimo oggetto dell'array (funziona con qualsiasi numero di eventi)
    for (const evento of eventi) {
        if (evento.evidenza === true) {   // solo quelli con "evidenza": true
            elenco.appendChild(creaEvento(evento));
        }
    }
}

// Richiesta Ajax con fetch: fetch restituisce una PROMESSA, i passi si scrivono uno dopo l'altro con .then
function caricaEventi() {
    fetch(URL_EVENTI)                         // 1. chiede i dati: restituisce una promessa
        .then((risposta) => {                 // 2. quando arriva la risposta...
            if (!risposta.ok) {               //    ok è true se lo status è 200 (o comunque 2xx)
                // throw salta direttamente al .catch, saltando il .then successivo
                throw new Error("Errore " + risposta.status);
            }
            return risposta.json();           //     ...legge il testo JSON e lo converte in oggetti (come JSON.parse, ma restituisce una promessa)
        })
        .then((eventi) => {                   // 3. quando il JSON è pronto: è già un array di oggetti
            mostraEventi(eventi);             //    (niente JSON.parse: lo ha fatto risposta.json(), perché risposta è già un oggetto JSON)
        })
        .catch((errore) => {                  // 4. se qualcosa è andato storto, in uno qualsiasi dei passi
            console.log("Richiesta fallita: " + errore.message);
        });
}

// ===== Avvio =====

// Al caricamento della pagina parte la richiesta
document.addEventListener("DOMContentLoaded", caricaEventi);

/*
// Per mettere anche il banner da JS, si fa come segue:
// ===== Costanti =====
const URL_BANNER = "https://raw.githubusercontent.com/Postitisnt/TecWebLab26-27/refs/heads/main/Lect6_JSBasics_PT2/raw/eventi_bg.jpg";

// ===== Avvio =====
document.addEventListener("DOMContentLoaded", () => {
    // Il valore deve essere quello del CSS, url("indirizzo"): lo costruiamo con la costante
    document.querySelector(".banner").style.backgroundImage = 'url("' + URL_BANNER + '")';
    caricaEventi();
});
*/