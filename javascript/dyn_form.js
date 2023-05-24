
function init() {
    let selectElement = document.getElementById("boxProductKeuze");
    for (const categorieObj of productenLijst) {
        let optGroup = document.createElement("optgroup");
        optGroup.label = `${categorieObj.categorie}`
        selectElement.appendChild(optGroup);
        for (const productObj of categorieObj.producten) {
            let option = document.createElement("option");
            option.textContent = `${productObj.naam}`;
            option.value = `${productObj.naam}`;
            optGroup.appendChild(option);
        }
    }
}

init()