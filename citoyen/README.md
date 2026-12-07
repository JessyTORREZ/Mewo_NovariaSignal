# Fonctionnement

Le **Controller** sert à définir une route et ce qui se passe quand on accède à cette route.
_Exemple :_
`#[Route('/signalements')] class SignalementController extends AbstractController`

Il sert principalement à afficher des vues `return $this->render('signalement/nouveau.html.twig', ['form' => $form]);`
Ces **vues** ce rangent dans le dossier `/templates` où l'on peut ensuite ranger en suivant une logique composants, et pages.

Idéalement on veut rendre les controllers simples et lisibles, la logique peut être préparée dans des dossiers `/forms` ou `/services`

Les dossiers `/entity` et `/repository` sont utilisés quand on gére une base de données via l'orm, on peut y définir nos tables ainsi que des getters & setters.
