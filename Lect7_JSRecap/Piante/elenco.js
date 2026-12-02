// Indirizzo del file JSON con i dati delle piante
const URL_PIANTE = "https://raw.githubusercontent.com/Postitisnt/TecWebLab26-27/refs/heads/main/Lect7_JS_Ajax/raw/piante.json";

// Riceve l'array di piante e aggiunge un <li> alla lista per ognuna
function mostraPiante(piante) {
    const elenco = document.getElementById("elenco");

    piante.forEach((pianta) => {
        const li = document.createElement("li");
        li.textContent = pianta.nome + " (" + pianta.n_piante + " in magazzino)";
        elenco.appendChild(li);
    });
}

// Chiede il JSON al server con fetch e, quando arriva, lo passa a mostraPiante
function caricaPiante() {
    fetch(URL_PIANTE)
        .then((risposta) => {
            if (!risposta.ok) {
                throw new Error("Errore " + risposta.status);
            }
            return risposta.json();   // converte il testo JSON in un array di oggetti
        })
        .then((piante) => {
            mostraPiante(piante);
        })
        .catch((errore) => {
            console.log("Richiesta fallita: " + errore.message);
        });
}

// Al caricamento della pagina parte la richiesta
document.addEventListener("DOMContentLoaded", caricaPiante);