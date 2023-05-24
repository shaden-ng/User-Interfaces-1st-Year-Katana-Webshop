const regexTemplate = new RegExp("^(?!\\s).+(?<!\\s)$");

initValidation();

function initValidation(){
    const voornaamEl = document.getElementById("inputVoornaam");
    const naamEl = document.getElementById("inputNaam");
    const emailEl = document.getElementById("inputEmail");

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
    const voornaamEl = document.getElementById("inputVoornaam");
    const errorMsgEl = document.getElementById("errorMsg");

    if(regexTemplate.test(voornaamEl.value)){
         errorMsgEl.innerText = "";
         voornaamEl.classList.add("validinput");
         return true;
    }else{
        errorMsgEl.innerText = "Spaties voor en achter je voornaam is niet toegelaten!";
        voornaamEl.classList.remove("validinput");
        return false;
    }
}
function validatieNaam() {
    const naamEl = document.getElementById("inputNaam");
    const errorMsgEl = document.getElementById("errorMsg");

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
    const emailEl = document.getElementById("inputEmail");
    const errorMsgEl = document.getElementById("errorMsg");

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

