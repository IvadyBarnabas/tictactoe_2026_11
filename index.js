const gombElemek = document.querySelectorAll(".block");
const kiIrasElem = document.getElementById("kiiras");
const ujJatekGomb = document.getElementById("ujjatek");

let kovetkezoJatekos = "X";
const lista=["","","","","","","","",""]

for (let i = 0; i < gombElemek.length; i++) {
    gombElemek[i].addEventListener("click", gombraKatt);
}

function gombraKatt(event) {
    const gomb = event.target;
    if (gomb.textContent === "") {
        gomb.textContent = kovetkezoJatekos;
        console.log(gomb.id)
        lista[gomb.id]=kovetkezoJatekos;
        console.log(lista)
        if (kovetkezoJatekos === "X") {
            kovetkezoJatekos = "O";
        }else {
            kovetkezoJatekos = "X";
        }
        kiIrasElem.textContent = kovetkezoJatekos + " következik";
    }
}