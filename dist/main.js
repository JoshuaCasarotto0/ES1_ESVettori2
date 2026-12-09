"use strict";
let libri = ["I Promessi Sposi", "Il Piccolo Principe", "1984", "Divina Commedia"];
let quantita = [10, 5, 8, 12];
let risultato = document.getElementById("risultato");
let messaggio = document.getElementById("messaggio");
function trova_libro() {
    let titolo = document.getElementById("titolo").value.trim();
    if (messaggio === null || risultato == null) {
        alert("Errore, valore messaggio o risultato non trovato");
        return;
    }
    if (titolo == "") {
        messaggio.innerHTML = "Errore, inserisci un titolo valido";
        return;
    }
    messaggio.innerHTML = "";
    risultato.innerHTML = "";
    let posizione = -1;
    for (let i = 0; i < libri.length; i++) {
        if (libri[i] == titolo) {
            posizione = i;
            break;
        }
    }
    if (posizione == -1) {
        messaggio.innerHTML = "Errore, libro non trovato";
        return;
    }
    messaggio.innerHTML = "";
    risultato.innerHTML = "Libro: " + libri[posizione] + " , copie disponibili: " + quantita[posizione];
}
function maggiore() {
    if (messaggio === null || risultato == null) {
        alert("Errore, valore messaggio o risultato non trovato");
        return;
    }
    if (libri.length <= 0 || quantita.length <= 0) {
        messaggio.innerHTML = "Errore, vettore non caricato";
        return;
    }
    messaggio.innerHTML = "";
    risultato.innerHTML = "";
    let posizione = 0;
    let massimo = quantita[0];
    for (let i = 1; i < quantita.length; i++) {
        if (quantita[i] > massimo) {
            massimo = quantita[i];
            posizione = i;
        }
    }
    risultato.innerHTML = "Libro con più copie dispoibili: " + libri[posizione] + ", copie vendute: " + massimo;
}
function minore() {
    if (messaggio === null || risultato == null) {
        alert("Errore, valore messaggio o risultato non trovato");
        return;
    }
    if (libri.length <= 0 || quantita.length <= 0) {
        messaggio.innerHTML = "Errore, vettore non caricato";
        return;
    }
    messaggio.innerHTML = "";
    risultato.innerHTML = "";
    let posizione = 0;
    let minimo = quantita[0];
    for (let i = 1; i < quantita.length; i++) {
        if (quantita[i] < minimo) {
            minimo = quantita[i];
            posizione = i;
        }
    }
    risultato.innerHTML = "Libro con meno copie disponibili: " + libri[posizione] + ", copie vendute: " + minimo;
}
//# sourceMappingURL=main.js.map