const wynik1 = document.getElementById("wynik1");
const wynik2 = document.getElementById("wynik2");
const wynik3 = document.getElementById("wynik3");
const wynik4 = document.getElementById("wynik4");
const wynik5 = document.getElementById("wynik5");
const wynik6 = document.getElementById("wynik6");
const wynik7 = document.getElementById("wynik7");
const wynik8 = document.getElementById("wynik8");
const wynik9 = document.getElementById("wynik9");
const wynik10 = document.getElementById("wynik10");

//Zadanie 1
function suma() {
    let a =+ document.getElementById("a").value;
    let b =+ document.getElementById("b").value;
    let c =+ document.getElementById("c").value;
    wynik1.innerHTML = "Suma: " + (a + b + c);
}

//Zadanie 2
function srednia() {
    let a =+ document.getElementById("d").value;
    let b =+ document.getElementById("e").value;
    let c =+ document.getElementById("f").value;
    wynik2.innerHTML = "Średnia: " + ((a + b + c)/3);
}

//Zadanie 3
function dzialania() {
    let x =+ document.getElementById("x").value;
    let y =+ document.getElementById("y").value;
    let suma = x + y;
    let roznica = x - y;
    let iloczyn = x * y;
    wynik3.innerHTML = "Suma: " + suma + "<br> Różnica: " + roznica + "<br> Iloczyn: " + iloczyn;
}

//Zadanie 4
function pierwiastek() {
    let x =+ document.getElementById("pierwiastek").value;
    wynik4.innerHTML = Math.sqrt(x).toFixed(2);
}

//Zadanie 5
function kwadrat() {
    let a =+ document.getElementById("bok").value;
    wynik5.innerHTML = a * a;
}

//Zadanie 6
function prostopadloscian() {
    let a =+ document.getElementById("bok1").value;
    let b =+ document.getElementById("bok2").value;
    let c =+ document.getElementById("bok3").value;
    wynik6.innerHTML = 2 * (a * b + a * c + b * c);
}

//Zadanie 7
function kolo() {
    let r = +document.getElementById("r").value;
    let pole = Math.PI * r * r;
    let obwod = 2 * Math.PI * r;
    wynik7.innerHTML = "Pole: " + pole.toFixed(2) + "<br>Obwód: " + obwod.toFixed(2);
}

//Zadanie 8
function paliwo1() {
    let cena =+ document.getElementById("cena1").value;
    wynik8.innerHTML = ((8/100) * 360 * cena).toFixed(2) + " zł";
}

//Zadanie 9
function paliwo2() {
    let cena =+ document.getElementById("cena2").value;
    let km =+ document.getElementById("km").value;
    let spalanie =+ document.getElementById("spalanie").value;
    wynik9.innerHTML = ((spalanie/100) * km * cena).toFixed(2) + " zł";
}

//Zadanie 10
function lokata() {
    let kwota =+ document.getElementById("kwota").value;
    wynik10.innerHTML = (kwota * 0.08 * 0.81).toFixed(2) + " zł";
}