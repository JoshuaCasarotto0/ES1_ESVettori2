let libri: string[] = ["I Promessi Sposi", "Il Piccolo Principe", "1984", "Divina Commedia"];
let quantita: number[] = [10, 5, 8, 12];
let risultato: HTMLElement | null = document.getElementById("risultato");
let messaggio: HTMLElement | null = document.getElementById("messaggio");

function trova_libro(): void{
    let titolo: string = (document.getElementById("titolo") as HTMLInputElement).value.trim();

    if(messaggio === null || risultato == null){
        alert("Errore, valore messaggio o risultato non trovato");
        return;
    }

    if(titolo == ""){
        messaggio.innerHTML = "Errore, inserisci un titolo valido";
        return;
    }

    messaggio.innerHTML = "";
    risultato.innerHTML = "";

    let posizione: number = -1;
    for(let i: number = 0; i < libri.length; i++){
        if(libri[i] == titolo){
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

function maggiore(): void{

    if(messaggio === null || risultato == null){
        alert("Errore, valore messaggio o risultato non trovato");
        return;
    }

    if(libri.length <= 0 || quantita.length <= 0){
        messaggio.innerHTML = "Errore, vettore non caricato";
        return;
    }

    messaggio.innerHTML = "";
    risultato.innerHTML = "";

    let posizione: number = 0;
    let massimo: number = quantita[0];
    for(let i: number = 1; i < quantita.length; i++){
        if(quantita[i] > massimo){
            massimo = quantita[i]; 
            posizione = i;
        }
    }

    risultato.innerHTML = "Libro con più copie dispoibili: " + libri[posizione] + ", copie vendute: " + massimo;
}

function minore(): void{

    if(messaggio === null || risultato == null){
        alert("Errore, valore messaggio o risultato non trovato");
        return;
    }

    if(libri.length <= 0 || quantita.length <= 0){
        messaggio.innerHTML = "Errore, vettore non caricato";
        return;
    }

    messaggio.innerHTML = "";
    risultato.innerHTML = "";

    let posizione: number = 0;
    let minimo: number = quantita[0];
    for(let i: number = 1; i < quantita.length; i++){
        if(quantita[i] < minimo){
            minimo = quantita[i]; 
            posizione = i;
        }
    }

    risultato.innerHTML = "Libro con meno copie disponibili: " + libri[posizione] + ", copie vendute: " + minimo;
}