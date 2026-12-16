//on ajoute la classe "js" à l'élément <html> pour indiquer que JavaScript est activé
document.documentElement.classList.add("js");

const menuBouton = document.querySelector(".menu-bouton");
const menu = document.querySelector("#menu-principal");

function basculerMenu(ouvrir) {
    menu.dataset.ouvert = String(ouvrir);
    menuBouton.setAttribute("aria-expanded", String(ouvrir));

}

menuBouton.addEventListener("click", () => {
    const estOuvert = menu.dataset.ouvert === "true";
    basculerMenu(!estOuvert);
})

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.dataset.ouvert === "true") {
        basculerMenu(false);
        menuBouton.focus();
    }

})

//Le menu est fermé par défaut au chargement de la page
basculerMenu(false);

// Complète les liens vers l'application citoyenne avec l'adresse de config.js
document.querySelectorAll("[data-lien-citoyen]").forEach((lien) => {
    lien.href = new URL(lien.getAttribute("href"), APP_CITOYEN_URL).href;
});
