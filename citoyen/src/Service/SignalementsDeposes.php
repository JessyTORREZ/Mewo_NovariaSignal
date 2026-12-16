<?php

namespace App\Service;

use Symfony\Component\HttpFoundation\RequestStack;

// Mémorise en session les signalements déposés par ce citoyen (réponse du POST à l'API).
// L'API ne sait pas qui a déposé quoi : la session garde la liste, le statut à jour est relu dans l'API.
class SignalementsDeposes
{
    private const CLE_SESSION = 'mes_signalements';

    public function __construct(private RequestStack $requestStack) {}

    /** @return list<array> du plus récent au plus ancien */
    public function tous(): array
    {
        $liste = array_values($this->session());
        usort($liste, fn($a, $b) => strcmp($b['created_at'], $a['created_at']));

        return $liste;
    }

    public function memoriser(array $signalement): void
    {
        $signalements = $this->session();
        $signalements[$signalement['reference']] = $signalement;

        $this->requestStack->getSession()->set(self::CLE_SESSION, $signalements);
    }

    private function session(): array
    {
        return $this->requestStack->getSession()->get(self::CLE_SESSION, []);
    }
}
