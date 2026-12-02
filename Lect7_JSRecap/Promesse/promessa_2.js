// Promesse 2 - Testa o croce: una promessa può andare bene o male
//
// Anche qui la promessa la creiamo NOI con new Promise. 
// Questa volta può finire in due modi:
//   - resolve(valore)  -> è andata bene: il valore arriva a .then
//   - reject(errore)   -> è andata male: l'errore arriva a .catch

// Restituisce una promessa che dopo 5 secondi si risolve (testa) o si rifiuta (croce)
function lanciaMoneta() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.5) {
                resolve("Testa! Hai vinto.");    // va bene: questa stringa arriva al .then
            } else {
                reject("Croce! Hai perso.");     // va male: questa stringa arriva al .catch
            }
        }, 5000);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const messaggio = document.getElementById("messaggio");

    document.getElementById("bottone").addEventListener("click", () => {
        messaggio.textContent = "La moneta gira...";
        messaggio.style.color = "black";

        const promessa = lanciaMoneta();
        console.log("1(AGNOSTIC). Subito dopo lanciaMoneta():", promessa);   // Promise {<pending>}

        // Viene eseguito UNO SOLO dei due: .then se c'è stato resolve, .catch se c'è stato reject
        promessa
            .then((testo) => {
                console.log("3(a). Dentro .then:", testo);
                console.log("4(a). La promessa adesso:", promessa);    // Promise {<fulfilled>: "Testa! ..."}
                messaggio.textContent = testo;
                messaggio.style.color = "green";
            })
            // Con più .then in fila, ognuno riceve quello che restituisce il precedente.
            // Se uno fallisce, i .then successivi vengono saltati e si va dritti al .catch in fondo,
            // che quindi basta mettere una volta sola per tutta la catena
            .catch((errore) => {
                console.log("3(b). Dentro .catch:", errore);
                console.log("4(b). La promessa adesso:", promessa);    // Promise {<rejected>: "Croce! ..."}
                messaggio.textContent = errore;
                messaggio.style.color = "red";
            });

        console.log("2(AGNOSTIC). Riga dopo .then e .catch: eseguita SUBITO, senza aspettare");
    });
});