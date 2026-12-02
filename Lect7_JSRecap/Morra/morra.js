// Morra cinese: il giocatore sfida il computer, vince chi arriva prima a 3 vittorie

// ===== Costanti e variabili =====

// Le tre scelte possibili: il computer ne pesca una a caso
const SCELTE = ["Sasso", "Carta", "Forbici"];

// Array associativo: per ogni scelta, quella che batte.
// BATTE["Sasso"] vale "Forbici": il sasso batte le forbici
const BATTE = {
    Sasso: "Forbici",
    Carta: "Sasso",
    Forbici: "Carta"
};

// Vittorie necessarie per vincere la partita
const VITTORIE_PER_VINCERE = 3;

// Lo storico (let perché cambiano a ogni round)
let vittorieGiocatore = 0;
let vittorieComputer = 0;
let pareggi = 0;

// ===== Funzioni =====

// Restituisce una scelta a caso del computer (posizione da 0 a 2 nell'array SCELTE)
function sceltaComputer() {
    const i = Math.floor(Math.random() * SCELTE.length);
    return SCELTE[i];
}

// Restituisce chi vince il round -> | "giocatore" | "computer" | "pareggio" |
function vincitore(giocatore, computer) {
    if (giocatore === computer) {
        return "pareggio";
    }
    if (BATTE[giocatore] === computer) { // la scelta del giocatore batte quella del computer?
        return "giocatore";
    }
    return "computer"; // altrimenti ha vinto il computer
}

// Scrive i tre contatori dello storico nella pagina
function aggiornaStorico() {
    document.getElementById("vittorieGiocatore").textContent = vittorieGiocatore;
    document.getElementById("vittorieComputer").textContent = vittorieComputer;
    document.getElementById("pareggi").textContent = pareggi;
}

// Se qualcuno è arrivato a 3 vittorie appare un messaggio finale e i bottoni vengono disattivati
function controllaFine() {
    const finale = document.getElementById("finale");
    if (vittorieGiocatore === VITTORIE_PER_VINCERE) {
        finale.textContent = "Partita finita... hai vinto tu! Ricarica la pagina per giocare ancora.";
    } else if (vittorieComputer === VITTORIE_PER_VINCERE) {
        finale.textContent = "Partita finita... ha vinto il computer! Ricarica la pagina per giocare ancora.";
    } else {
        return;   // nessuno è arrivato a 3: la partita continua
    }
    // Se siamo qui la partita è finita, quindi niente più click
    document.querySelectorAll(".scelta").forEach((bottone) => {
        bottone.disabled = true;
    });
}

// Un round completo: 
// 1. riceve la scelta del giocatore, 
// 2. fa scegliere il computer,
// 3. mostra le scelte e il risultato, 
// 4. aggiorna lo storico, 
// 5. controlla se la partita è finita
function gioca(giocatore) {
    const computer = sceltaComputer();
    document.getElementById("sceltaGiocatore").textContent = giocatore;
    document.getElementById("sceltaComputer").textContent = computer;

    const esito = vincitore(giocatore, computer);
    const risultato = document.getElementById("risultato");
    if (esito === "giocatore") {
        risultato.textContent = "Hai vinto!";
        vittorieGiocatore = vittorieGiocatore + 1;
    } else if (esito === "computer") {
        risultato.textContent = "Hai perso!";
        vittorieComputer = vittorieComputer + 1;
    } else {
        risultato.textContent = "Pareggio!";
        pareggi = pareggi + 1;
    }

    aggiornaStorico();
    controllaFine();
}

// ===== Avvio =====

// Quando la pagina è pronta colleghiamo i tre bottoni:
// querySelectorAll li prende tutti (classe "scelta"), forEach li scorre uno alla volta,
// e dataset.scelta legge l'attributo data-scelta del bottone cliccato ("Sasso", ...)
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".scelta").forEach((bottone) => {
        bottone.addEventListener("click", () => {
            gioca(bottone.dataset.scelta);
        });
    });
});