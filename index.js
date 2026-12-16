
const kiIrasElem = document.getElementById("kiiras");
const ujJatekGomb = document.getElementById("ujjatek");
const jatekTerElem = document.getElementsByClassName("jatekter");

let szamlalo = 0;
let kovetkezoJatekos = "X";
let jatekVege = false;

const lista = ["","","","","","","","",""];

ujJatekGomb.addEventListener("click", ujJatekGombraKatt);

function ujJatekGombraKatt(){
    const htmlKod = `
        <div class="block" id="0"></div>
        <div class="block" id="1"></div>
        <div class="block" id="2"></div>
        <div class="block" id="3"></div>
        <div class="block" id="4"></div>
        <div class="block" id="5"></div>
        <div class="block" id="6"></div>
        <div class="block" id="7"></div>
        <div class="block" id="8"></div>
    `;

    jatekTerElem[0].innerHTML = "";
    jatekTerElem[0].insertAdjacentHTML("beforeend", htmlKod);

    const gombElemek = document.querySelectorAll(".block");

    for (let i = 0; i < gombElemek.length; i++) {
        gombElemek[i].addEventListener("click", gombraKatt);
    }

    for (let index = 0; index < lista.length; index++) {
        lista[index] = "";
        gombElemek[index].textContent = "";
    }

    kovetkezoJatekos = "X";
    kiIrasElem.textContent = kovetkezoJatekos + " következik";
    szamlalo = 0;
    jatekVege = false;
}

function gombraKatt(event) {
    const gomb = event.target;

    if (gomb.textContent === "" && jatekVege === false) {
        gomb.textContent = kovetkezoJatekos;
        lista[gomb.id] = kovetkezoJatekos;
        szamlalo++;

        if (
            (lista[0] === kovetkezoJatekos && lista[1] === kovetkezoJatekos && lista[2] === kovetkezoJatekos) ||
            (lista[3] === kovetkezoJatekos && lista[4] === kovetkezoJatekos && lista[5] === kovetkezoJatekos) ||
            (lista[6] === kovetkezoJatekos && lista[7] === kovetkezoJatekos && lista[8] === kovetkezoJatekos) ||
            (lista[0] === kovetkezoJatekos && lista[3] === kovetkezoJatekos && lista[6] === kovetkezoJatekos) ||
            (lista[1] === kovetkezoJatekos && lista[4] === kovetkezoJatekos && lista[7] === kovetkezoJatekos) ||
            (lista[2] === kovetkezoJatekos && lista[5] === kovetkezoJatekos && lista[8] === kovetkezoJatekos) ||
            (lista[0] === kovetkezoJatekos && lista[4] === kovetkezoJatekos && lista[8] === kovetkezoJatekos) ||
            (lista[2] === kovetkezoJatekos && lista[4] === kovetkezoJatekos && lista[6] === kovetkezoJatekos)
        ) {
            kiIrasElem.textContent = kovetkezoJatekos + " nyert!";
            jatekVege = true;
        }

        else if (szamlalo === 9) {
            kiIrasElem.textContent = "Döntetlen!";
            jatekVege = true;
        }

        else {
            if (kovetkezoJatekos === "X") {
                kovetkezoJatekos = "O";
            } else {
                kovetkezoJatekos = "X";
            }
            kiIrasElem.textContent = kovetkezoJatekos + " következik";
        }
    }
}
