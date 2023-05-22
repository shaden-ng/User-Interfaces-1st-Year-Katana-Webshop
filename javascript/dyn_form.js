let selectElement = document.getElementById("boxProductKeuze");
for (const categorieObj of productenLijst) {
    let option = document.createElement("option");
    option.textContent = `-----${categorieObj.categorie}-----`
    selectElement.appendChild(option);
    option.disabled = true;
    // Iterate over each product in the category
    for (const productObj of categorieObj.producten) {
        let option = document.createElement("option");
        option.textContent = `${productObj.naam}`;
        option.value = `${productObj.naam}`;
        selectElement.appendChild(option);
    }
}