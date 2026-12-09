import { Controller } from "@hotwired/stimulus";

// Empêche un second envoi du formulaire tant que le premier n'a pas abouti
export default class extends Controller {
    static targets = ["bouton"];

    envoyer(event) {
        // Second appel : on bloque l'envoi
        if (this.enCours) {
            event.preventDefault();
            return;
        }

        // Premier appel : on laisse partir l'envoi et on verrouille
        this.enCours = true;
        this.boutonTarget.disabled = true;
        this.boutonTarget.textContent = "Envoi en cours…";
    }
}
