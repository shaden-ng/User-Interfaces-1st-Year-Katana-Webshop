function addHTML() {
    const gegevensEl = document.getElementById("gegevens");

    const html = `
<article id="fiche">
<h2>Product Fiche</h2>
<img src="../media/${getProduct().img}" alt="${getProduct().naam}"/>
<p class="designValues">Naam: ${getProduct().naam}</p>
<p>Prijs: ${getProduct().prijs}</p>
<p>Blad Materiaal: ${getProduct().bladMateriaal}</p>
<p>Detail Pagina: <a href="../html/${getProduct().detailpagina}">Click hier</a></p>
<p>Beschrijving: ${getProduct().beschrijving}</p>
</article>`
    ;

    gegevensEl.insertAdjacentHTML('afterend', html);
}

addHTML();

function getProduct() {
    const query = window.location.search;
    const searchParams = new URLSearchParams(query);
    const productName = searchParams.get("productKeuze");

    let product;

    for (const categorieObj of productenLijst) {
        for (const productObj of categorieObj.producten) {
            if (productName == productObj.naam) {
                product = productObj;
                break;
            }
        }
    }
    return product;
}