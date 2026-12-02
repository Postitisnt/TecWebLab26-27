// Generatore di password: password casuali con lunghezza e caratteri scelti dall'utente

// ===== Costanti =====

// I gruppi di caratteri tra cui pescare (le minuscole ci sono sempre)
const MINUSCOLE = "abcdefghijklmnopqrstuvwxyz";
const MAIUSCOLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMERI = "0123456789";
const SPECIALI = "!@#$%^&*";

// Lunghezza minima e massima ammesse
const LUNGHEZZA_MIN = 6;
const LUNGHEZZA_MAX = 20;

// ===== Funzioni =====

// Controlla i dati inseritim, poi restituisce il messaggio di errore, oppure "" se è tutto ok
function valida(lunghezza, maiuscole, numeri, speciali) {
    // Number.isInteger è false per i numeri con la virgola e per NaN (campo vuoto o non numerico)
    if (!Number.isInteger(lunghezza) || lunghezza < LUNGHEZZA_MIN || lunghezza > LUNGHEZZA_MAX) {
        return "La lunghezza deve essere un numero intero da " + LUNGHEZZA_MIN + " a " + LUNGHEZZA_MAX + ".";
    }
    // || = oppure -> basta che una delle tre sia spuntata
    if (!(maiuscole || numeri || speciali)) { // or -> ritorna falso solo se TUTTE le opzioni sono false, 
                                              // se almeno una è vera invece torna true.
        return "Seleziona almeno un'opzione tra maiuscole, numeri e caratteri speciali.";
    }
    return "";
}

// Restituisce una stringa con tutti i caratteri ammessi, in base alle opzioni scelte
function caratteriAmmessi(maiuscole, numeri, speciali) {
    let caratteri = MINUSCOLE;
    if (maiuscole) {
        caratteri = caratteri + MAIUSCOLE;
    }
    if (numeri) {
        caratteri = caratteri + NUMERI;
    }
    if (speciali) {
        caratteri = caratteri + SPECIALI;
    }
    return caratteri;
}

// Crea una password lunga quanto "lunghezza", con caratteri pescati a caso dalla stringa "caratteri"
function creaPassword(lunghezza, caratteri) {
    let password = "";
    for (let i = 0; i < lunghezza; i++) {
        // Posizione a caso nella stringa -> Math.random() non arriva mai a 1, quindi
        // il risultato va da 0 a caratteri.length - 1 (es. con 26 lettere, va da 0 -min- a 25 -max)
        const posizione = Math.floor(Math.random() * caratteri.length);
        password = password + caratteri[posizione]; // una stringa si indicizza come un array 
                                                    // (e.g., caratteri[3] prende il quarto della stringa)
    }
    return password;
}

// Aggiunge la password in fondo all'elenco della cronologia
function aggiungiACronologia(password) {
    const voce = document.createElement("li");
    voce.textContent = password;
    document.getElementById("cronologia").appendChild(voce);
}

// Al click su "Genera Password": 
//      1. legge le opzioni dell'utente, 
//      2. le controlla, 
//      3. crea e mostra la password
function genera() {
    // .value di un input ritorna sempre TESTO ("12"), quindi poi Number lo trasforma nel numero (12)
    const lunghezza = Number(document.getElementById("lunghezza").value);
    // .checked di una checkbox è true se è spuntata, false altrimenti
    const maiuscole = document.getElementById("maiuscole").checked;
    const numeri = document.getElementById("numeri").checked;
    const speciali = document.getElementById("speciali").checked;

    const errore = valida(lunghezza, maiuscole, numeri, speciali);
    document.getElementById("errore").textContent = errore;
    if (errore !== "") {
        return;   // Impostazioni sbagliate! Ci fermiamo qui, niente password
    }

    const caratteri = caratteriAmmessi(maiuscole, numeri, speciali);
    const password = creaPassword(lunghezza, caratteri);

    document.getElementById("password").textContent = password;
    aggiungiACronologia(password);
}

// ===== Avvio =====

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("genera").addEventListener("click", genera);
});