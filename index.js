const kiIrasElem = document.getElementById("kiiras");
const ujJatekGomb = document.getElementById("ujjatek");
const jatekTerElem = document.getElementsByClassName("jatekter")
let szamlalo = 0;  
let kovetkezoJatekos = "X";
const lista=["","","","","","","","",""];



ujJatekGomb.addEventListener("click" , ujJatekGombraKatt);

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
}

function gombraKatt(event) { 
    const gomb = event.target;
    if (gomb.textContent === "") {
        gomb.textContent = kovetkezoJatekos;
        console.log(gomb.id)
        lista[gomb.id]=kovetkezoJatekos;
        console.log(lista)
        szamlalo +=1;
        console.log(szamlalo)
        if (kovetkezoJatekos === "X") {
            kovetkezoJatekos = "O";
        }else {
            kovetkezoJatekos = "X";
        }
        kiIrasElem.textContent = kovetkezoJatekos + " következik";
    }    
        
}

