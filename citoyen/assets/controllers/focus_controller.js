import { Controller } from "@hotwired/stimulus";

// Place le focus sur l'élément dès qu'il apparaît dans la page
export default class extends Controller {
    connect() {
        this.element.focus();
    }
}
