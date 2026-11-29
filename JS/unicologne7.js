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



//Übungsaufgabe 25: Typkonvertierung
/*Es sind gegeben zwei Strings, length und width, die die Abmessungen eines Rechtecks darstellen.

- Konvertieren Sie sowohl length als auch width zu Gleitkommazahlen mit der geeigneten Typkonvertierungsfunktion.
- Berechnen Sie die Fläche des Rechtecks und speichern Sie sie in einer Variable area.
- Berechnen Sie den Umfang des Rechtecks und speichern Sie ihn in einer Variable perimeter.
- Geben Sie sowohl die Fläche als auch den Umfang im folgenden Format aus:
- "The area is: [area] and the perimeter is: [perimeter]". */

//Gegeben:
let length = inp[0] //Diese Zeile nicht ändern
let width = inp[1] //Diese Zeile nicht ändern

// Konvertiere Länge und Breite zu Gleitkommazahlen
length = parseFloat(length);
width = parseFloat(width);

//Neuer Code:
//Berechnen Fläche und Umfang
let area = length * width;
let perimeter = 2 * (length + width);

// Geben Sie die Ergebnisse aus
console.log("The area is: " + area + " and the perimeter is: " + perimeter);



//Übungsaufgabe 26: Typkonvertierung
/*Es sind mehrere Variablen mit unterschiedlichen Werten vorgegeben. Die Aufgabe ist es, jeden Platzhalter null zu ersetzen 
und im Startcode den passenden Umwandlungsaufruf einzusetzen:

- Wandeln Sie Sie den String '42' mit Boolean() in einen Boolean um.
- Wandeln Sie die Zahl 0 mit Boolean() in einen Boolean um.
- Wandeln Sie die Zahl 7 mit Boolean() in einen Boolean um.
- Wandeln Sie den leeren String '' mit Boolean() in einen Boolean um.
- Wandle Sie den Boolean true mit String() in einen String um.
- Wandeln die Zahl 123 mit String() in einen String um.

Um beispielsweise stringValue in einen Boolean umzuwandeln, ersetzen Sie null durch Boolean(stringValue), sodass die Zeile so lautet:
console.log("Boolean('42'): ", Boolean(stringValue));*/

//Gegeben:
const stringValue = '42';
const zeroNumber = 0;
const positiveNumber = 7;
const emptyString = '';
const boolValue = true;
const numValue = 123;

// WandelnstringValue in einen booleschen Wert um und gib das Ergebnis in der Konsole aus
console.log("Boolean('42'): ", Boolean(stringValue));

// Wandeln zeroNumber in einen booleschen Wert um und gib das Ergebnis in der Konsole aus
console.log("Boolean(0): ", Boolean(zeroNumber));

// Wandeln positiveNumber in einen booleschen Wert um und gib das Ergebnis in der Konsole aus
console.log("Boolean(7): ", Boolean(positiveNumber));

// Wandeln emptyString in einen booleschen Wert um und gib das Ergebnis in der Konsole aus
console.log("Boolean(''): ", Boolean(emptyString));

// Wandeln boolValue in eine Zeichenkette um und gib das Ergebnis in der Konsole aus
console.log("String(true): ", String(boolValue));

// Wandeln numValue in eine Zeichenkette um und gib das Ergebnis in der Konsole aus
console.log("String(123): ", String(numValue));