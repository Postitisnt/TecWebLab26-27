// Promesse 1 - Una promessa che si risolve dopo 2 secondi
//
// Una promessa è un oggetto che rappresenta un risultato che arriverà PIÙ TARDI.
// Chi la crea decide quando è pronta chiamando resolve(valore).
// Chi la usa dice cosa fare quando è pronta con .then(funzione).
//
// Qui la promessa la creiamo NOI (new Promise) e decidiamo quando è pronta con resolve.
// Con fetch invece la promessa la crea fetch, e il resolve lo fa il browser in automatico quando arriva
// la risposta: noi scriviamo solo .then e .catch

// Restituisce una promessa che si risolve dopo 2 secondi
function aspetta() {
    return new Promise((resolve) => {
        // setTimeout esegue la funzione UNA volta, dopo 5000 millisecondi
        // (come setInterval, ma senza ripetere)
        setTimeout(() => {
            resolve("Sono passati 5 secondi!"); // la promessa è pronta -> il valore va a .then
        }, 5000);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const messaggio = document.getElementById("messaggio");

    document.getElementById("bottone").addEventListener("click", () => {
        messaggio.textContent = "Aspetto...";

        // aspetta() restituisce SUBITO la promessa, ancora vuota (pending): la stringa del resolve
        // arriva solo dopo 5 secondi, e la riceviamo SOLO attraverso .then (nel parametro "testo").
        // Scrivere const testo = aspetta(); darebbe la promessa, non la stringa
        const promessa = aspetta();
        console.log("1. Subito dopo aspetta():", promessa);         // Promise {<pending>}

        promessa.then((testo) => {
            console.log("3. Dentro .then, dopo 5 secondi:", testo);  // la stringa del resolve
            console.log("4. La promessa adesso:", promessa);         // Promise {<fulfilled>: "..."}
            messaggio.textContent = testo;
        });

        // Il codice non si ferma ad aspettare: questa riga viene eseguita SUBITO, prima del .then
        console.log("2. Riga dopo .then: eseguita SUBITO, senza aspettare");
    });
});