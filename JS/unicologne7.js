//Übungsaufgabe 23 
//Es ist ein Code gegeben, der eine Zufallszahl als Eingabe in eine Variable namens rnd speichert.

/*Geben Sie "The input is: " gefolgt vom Wert von rnd aus.
Geben Sie aus:
    "The number is even.", wenn rnd gerade ist.
    "The number is odd.", wenn rnd ungerade ist. */

let rnd = inp; //Diese Zeile nicht ändern

console.log("The input is: " + rnd);

if (rnd % 2 === 0) {
    console.log("The number is even.");
} else {
    console.log("The number is odd.");
}



//Übungsaufgabe 24: Typkonvertierung 
//Gegeben sind zwei Zeichenfolgen var1 und var2. Wandle sie in Gleitkommazahlen um und gib das Produkt der beiden aus.

//Gegeben:
let var1 = inp[0] // Diese Zeile nicht ändern
let var2 = inp[1] // Diese Zeile nicht ändern

//Neuer Code:
var1 = parseFloat(var1)
var2 = parseFloat(var2)
console.log(var1 * var2)