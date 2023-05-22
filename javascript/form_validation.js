const voornaamEl = document.getElementById("inputVoornaam");
const naamEl = document.getElementById("inputNaam");
const emailEl = document.getElementById("inputEmail");
const errorMsgEl = document.getElementById("errorMsg");

const regexTemplate = new RegExp("^(?!\\s).+(?<!\\s)$");

window.addEventListener("load",(event) =>init());


function init(){
    voornaamEl.addEventListener("blur", event =>{
        validatieVoorNaam();
    });
    naamEl.addEventListener("blur", event =>{
        validatieNaam();
    });
    emailEl.addEventListener("input", event =>{
        validatieEmail()
    })

    const form = document.querySelector("form");

    form.addEventListener("submit", (e) => {
        // const regex = new RegExp("^[^\\s]([a-zA-Z])|\\s+[^\\s]$");
        if (!validatieVoorNaam()) {
            e.preventDefault();
        }
        if (!validatieNaam()) {
            e.preventDefault();
        }
        if (!validatieEmail()) {
            e.preventDefault();
        }
    });

}
function validatieVoorNaam() {
     if(regexTemplate.test(voornaamEl.value)){
         console.log(voornaamEl.classList);
         voornaamEl.classList.add("validinput");
         return true;
    }else{
        errorMsgEl.innerText = "Spaties voor en achter je voornaam is niet toegelaten!";
        voornaamEl.classList.remove("validinput");
        return false;
    }
}
function validatieNaam() {
    if(regexTemplate.test(naamEl.value)){
        errorMsgEl.innerText = "";
        naamEl.classList.add("validinput");
        return true;
    }else{
        errorMsgEl.innerText = "Spaties voor en achter je naam is niet toegelaten!";
        naamEl.classList.remove("validinput");
        return false;
    }
}

function validatieEmail(){
    const regexTemplateEmail = new RegExp("^[A-Za-z]+.[A-Za-z]+@(student.)?kdg.be$");
    if(regexTemplateEmail.test(emailEl.value)){
        errorMsgEl.innerText = "";
        emailEl.classList.add("validinput");
        return true;
    }else{
        errorMsgEl.innerText = "Verkeerd Email-address!";
        emailEl.classList.remove("validinput");
        return false;
    }
}

