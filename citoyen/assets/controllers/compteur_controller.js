import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
    static targets = ["champ", "sortie"];
    static values = { max: Number };

    connect() {
        this.maj();
    }

    maj() {
        const longueur = this.champTarget.value.length;
        this.sortieTarget.textContent = `${longueur} / ${this.maxValue} caractères`;
        this.sortieTarget.classList.toggle(
            "champ__compteur--limite",
            longueur >= this.maxValue * 0.9,
        );
    }
}
