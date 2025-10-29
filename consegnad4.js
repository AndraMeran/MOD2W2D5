
// Carrello e sconti particolari

/*
Oggi il tuo compito Ã¨ creare la logica per un sito di e-commerce che deve supportare sconti extra per utenti speciali.
A partire da una lista di prezzi, un utente e un costo di spedizione l'algoritmo deve determinare il costo totale del carrello.


Se l'utente ha la proprietÃ  "isAmbassador" con valore true, il carrello deve venire scontato del 30%, PRIMA di calcolare la spedizione (anche gli utenti speciali pagano le spedizioni).
Se l'utente ha la proprietÃ  "isAmbassador" con valore false, il carrello NON deve venire scontato.
In entrambi i casi, la spedizione Ã¨ gratuita per ogni carrello con costo superiore a 100. Altrimenti, aggiungi il valore fornito per coprire il costo della spedizione.

In basso troverai degli esempi di utenti, una lista prezzi e un costo fisso di spedizione.
Crea un array di utenti (usando .push) e stampa, per ogni utente (quindi con un loop) la frase "NOMEUTENTE COGNOMEUTENTE e' / non e' un ambassador" basandoti sui dati contenuti nell'oggetto. 
ES. L'utente Marco Rossi e' un ambassador, quindi la frase dovrebbe essere "Marco Rossi e' un ambassador"
Infine, crea un SECONDO array in cui inserirai SOLO gli ambassador.
*/

const marco = {
  name: "Marco",
  lastName: "Rossi",
  isAmbassador: true,
}

const paul = {
  name: "Paul",
  lastName: "Flynn",
  isAmbassador: false,
}

const amy = {
  name: "Amy",
  lastName: "Reed",
  isAmbassador: false,
}

const prices = [34, 5, 2, 40, 10, 20, 100]
const shippingCost = 50
let utenteCheEffettuaLAcquisto = marco //cambia il valore qui per provare se il tuo algoritmo funziona!


//TOTALE ARRAY 
 let total = 0;
for (let i = 0; i < prices.length; i++) {
    total = total + prices[i]; //qui il codice prende il valore di total, 0 e lo somma uno per uno gli indici del array - si può scriere anche total += prices[i]
 }
 //
//se utente isAmbassador sconto del 30% se non Ambassador NO sconto. - carello gratuito solo se totale superiore a 100. Altrimenti, aggiungi il valore fornito per coprire il costo della spedizione.

if (utenteCheEffettuaLAcquisto.isAmbassador) { //QUI individuiamo se l'utente è un isAmbassador - stampa scontoSI o scontoNO
  total = total * 0.7; // sconto del 30% Prendo il totale e moltiplicalo per 0.7 → cioè 70% del prezzo, perché 100% - 30% = 70%.
  console.log('scontoSI');
} else {
    console.log('scontoNO');
} 
console.log('totale da pagare', total)

if (total <= 100) {
    total = total + shippingCost;
    console.log('Spedizione a pagamento', total)
}
console.log('prezzo totale e spedizione', total)

//seconda parte dell'esercizio Crea un array di utenti (usando .push) e stampa, per ogni utente (quindi con un loop) la frase "NOMEUTENTE COGNOMEUTENTE e' / non e' un ambassador" basandoti sui dati contenuti nell'oggetto. 
/*ES. L'utente Marco Rossi e' un ambassador, quindi la frase dovrebbe essere "Marco Rossi e' un ambassador"
Infine, crea un SECONDO array in cui inserirai SOLO gli ambassador.
*/
let users = [];
users.push(marco, amy,paul);
console.log(users)

let i = 0;
for (let i = 0; i < users.length; i++) {
    console.log(users[i].name + ' ' + users[i].lastName + ' ')

if (users[i].isAmbassador) {
    console.log('is Ambassador')
} else {
    console.log('Non è un Ambassador')
}
} 

/*crea un SECONDO array in cui inserirai SOLO gli ambassador.
*/
let usersAmbassador = [];
for (let i = 0; i < users.length; i++) {
    if (users[i].isAmbassador) {
        usersAmbassador.push(users[i]);
    }
}
console.log(usersAmbassador) //qui si vede in stampa { name: "Marco", lastName: "Rossi", isAmbassador: true },
   
//nel es: sotto si vede solo Marco, Rossi, True, ma non in linea, vanno tutti e tre a capo - come faccio a metterli tutti e tre i valori sulla stessa riga????
for (let i = 0; i < users.length; i++) {
    if (users[i].isAmbassador) {
       usersAmbassador.push(users[i].name, users[i].lastName, users[i].isAmbassador)
    }
}
console.log(usersAmbassador)




