// 1 Zadatak //
function prosjek(b1, b2, b3, b4, b5) {

    let suma = b1 + b2 + b3 + b4 + b5;
    let rezultat = suma / 5;
    return rezultat;
}

function prolaz(bodovi) {
    if (bodovi >= 50) {
        return true;
    } else {
        return false;
    }
}

function odlican(bodovi) {
    if (bodovi >= 80 && bodovi <= 100) {
        return true;
    } else {
        return false;
    }
}

function izjestaj(ime, b1, b2, b3, b4, b5) {
    let prosjekBodova = prosjek(b1, b2, b3, b4,b5);
    console.log(ime + " je ostvario prosjek bodova: " + prosjekBodova);
}