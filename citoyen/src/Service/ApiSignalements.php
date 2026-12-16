<?php

namespace App\Service;

use App\Dto\NouveauSignalement;
use Symfony\Contracts\HttpClient\Exception\ExceptionInterface;
use Symfony\Contracts\HttpClient\HttpClientInterface;

// Le seul endroit de l'application citoyenne qui appelle l'API
class ApiSignalements
{
    public function __construct(
        private HttpClientInterface $apiClient,
        private HttpClientInterface $apiLectureClient,
    ) {}

    /** @return array le signalement créé, tel que renvoyé par l'API */
    public function deposer(NouveauSignalement $donnees): array
    {
        try {
            $reponse = $this->apiClient->request('POST', 'signalements', [
                'headers' => ['Idempotency-Key' => $donnees->cleIdempotence],
                'json' => [
                    'title' => trim($donnees->title),
                    'category' => $donnees->category,
                    'district' => $donnees->district,
                    'description' => trim($donnees->description),
                ],
            ]);
            $statut = $reponse->getStatusCode();
            $corps = $reponse->toArray(false);
        } catch (ExceptionInterface) {
            throw new ErreurApi('Le service est injoignable, veuillez réessayer.', 0);
        }

        if ($statut === 201 || $statut === 200) {
            return $corps;
        }

        if ($statut === 422) {
            throw new ErreurApi('Le serveur a refusé certaines données.', 422, $corps['fields'] ?? []);
        }

        throw new ErreurApi('Le service est momentanément indisponible, veuillez réessayer.', $statut);
    }

    /** @return array|null le signalement complet (avec history), ou null si la référence n'existe pas */
    public function parReference(string $reference): ?array
    {
        $reference = strtoupper($reference);
        $liste = $this->lire('signalements', ['q' => $reference]);

        foreach ($liste['data'] ?? [] as $resume) {
            if ($resume['reference'] === $reference) {
                return $this->parId($resume['id']);
            }
        }

        return null;
    }

    /** @return array|null le signalement complet, ou null s'il n'existe pas (404) */
    public function parId(int $id): ?array
    {
        return $this->lire('signalements/' . $id);
    }

    private function lire(string $chemin, array $parametres = []): ?array
    {
        try {
            $reponse = $this->apiLectureClient->request('GET', $chemin, ['query' => $parametres]);
            $statut = $reponse->getStatusCode();
            $corps = $reponse->toArray(false);
        } catch (ExceptionInterface) {
            throw new ErreurApi('Le service est injoignable, veuillez réessayer.', 0);
        }

        if ($statut === 404) {
            return null;
        }

        if ($statut !== 200) {
            throw new ErreurApi('Suivi momentanément indisponible, veuillez réessayer.', $statut);
        }

        return $corps;
    }
}
