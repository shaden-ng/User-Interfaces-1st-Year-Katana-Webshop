window.addEventListener("load",(event) =>init());

function init() {
    showValueOf("emailValue", "email");
    showValueOf("telValue", "tel");
    showValueOf("voornaamValue", "voornaam");
    showValueOf("naamValue", "naam");
    showValueOf("adresValue", "adres");
    showValueOf("optioneelValue", "optioneelToevoeging");
    showValueOf("postValue", "postalCode");
    showValueOf("cityValue", "stad");
    showValueOf("verzendMethodeValue", "verzendingMethode");
    showValueOf("productKeuzeValue", "productKeuze");
    showValueOf("textEngravingValue", "textEngraving");
    showValueOf("sageoColorValue", "sageoKleur");
    showValueOf("aantalValue", "aantal");
    showValueOf("StickerValue", "stickerAfbeelding");
}

function showValueOf(elementID, elementName){
    const query = window.location.search;
    const searchParams = new URLSearchParams(query);
    document.getElementById(elementID).innerText = searchParams.get(elementName);
}

