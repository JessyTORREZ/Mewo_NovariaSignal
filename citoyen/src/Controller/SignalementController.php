<?php

namespace App\Controller;

use App\Dto\NouveauSignalement;
use App\Form\SignalementType;
use App\Service\ApiSignalements;
use App\Service\ErreurApi;
use App\Service\SignalementsDeposes;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/signalements')]
class SignalementController extends AbstractController
{
    public function __construct(
        private SignalementsDeposes $signalements,
        private ApiSignalements $api,
    ) {}

    #[Route('/nouveau', name: 'signalement_nouveau', methods: ['GET', 'POST'])]
    public function nouveau(Request $request): Response
    {
        $donnees = new NouveauSignalement();
        $donnees->cleIdempotence = bin2hex(random_bytes(16));
        $form = $this->createForm(SignalementType::class, $donnees);
        $form->handleRequest($request);

        if ($form->isSubmitted() && $form->isValid()) {
            try {
                $signalement = $this->api->deposer($donnees);
                $this->signalements->memoriser($signalement);
                $this->addFlash('succes', sprintf('Signalement envoyé. Notez votre code : %s', $signalement['reference']));

                return $this->redirectToRoute(
                    'signalement_suivi',
                    ['code' => $signalement['reference']],
                    Response::HTTP_SEE_OTHER,
                );
            } catch (ErreurApi $erreur) {
                $form->addError(new FormError($erreur->getMessage()));
                foreach ($erreur->champs as $champ => $message) {
                    if ($form->has($champ)) {
                        $form->get($champ)->addError(new FormError($message));
                    }
                }
            }
        }

        return $this->render('signalement/nouveau.html.twig', ['form' => $form]);
    }

    #[Route('/suivi', name: 'signalement_suivi', methods: ['GET'])]
    public function suivi(Request $request): Response
    {
        $code = trim((string) $request->query->get('code', ''));
        $erreur = null;
        $resultat = null;

        if ($code !== '') {
            if (!preg_match('/^SIG-\d{3,}$/i', $code)) {
                $erreur = 'Le code doit être de type SIG-XXX.';
            } else {
                try {
                    $resultat = $this->api->parReference($code);
                    if ($resultat === null) {
                        $erreur = 'Aucun signalement avec ce code, vérifiez-le.';
                    }
                } catch (ErreurApi $e) {
                    $erreur = $e->getMessage();
                }
            }
        }

        return $this->render('signalement/suivi.html.twig', [
            'code' => $code,
            'erreur' => $erreur,
            'resultat' => $resultat,
        ]);
    }

    #[Route('', name: 'signalement_liste', methods: ['GET'])]
    public function liste(): Response
    {
        // Uniquement les signalements déposés par ce citoyen (la liste complète est dans le dashboard)
        $signalements = $this->signalements->tous();
        $erreur = null;

        try {
            foreach ($signalements as $i => $depose) {
                $aJour = $this->api->parId($depose['id']);
                // Après un redémarrage de l'API, le même id peut désigner le signalement de quelqu'un d'autre
                if ($aJour !== null && $aJour['created_at'] === $depose['created_at']) {
                    $signalements[$i] = $aJour;
                }
            }
        } catch (ErreurApi) {
            $erreur = 'Les statuts n\'ont pas pu être actualisés, ils sont peut-être anciens. Veuillez recharger la page.';
        }

        return $this->render('signalement/liste.html.twig', [
            'signalements' => $signalements,
            'erreur' => $erreur,
        ]);
    }
}
