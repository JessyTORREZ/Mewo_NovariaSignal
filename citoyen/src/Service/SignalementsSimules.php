<?php

namespace App\Service;

use App\Dto\NouveauSignalement;
use Symfony\Component\HttpFoundation\RequestStack;


class SignalementsSimules
{
    private const CLE_SESSION = 'mes_signalements';

    private const DONNEES = [
        ['reference' => 'SIG-001', 'title' => 'Lampadaire éteint rue des Tilleuls', 'category' => 'eclairage', 'district' => 'Centre', 'status' => 'resolved', 'created_at' => '2026-11-18T08:12:00Z', 'updated_at' => '2026-11-25T10:00:00Z'],
        ['reference' => 'SIG-002', 'title' => 'Nid-de-poule avenue du Port', 'category' => 'voirie', 'district' => 'Sud', 'status' => 'in_progress', 'created_at' => '2026-11-18T10:40:00Z', 'updated_at' => '2026-11-19T09:05:00Z'],
        ['reference' => 'SIG-003', 'title' => 'Dépôt sauvage près du gymnase', 'category' => 'proprete', 'district' => 'Nord', 'status' => 'submitted', 'created_at' => '2026-11-19T07:55:00Z', 'updated_at' => '2026-11-19T07:55:00Z'],
        ['reference' => 'SIG-004', 'title' => 'Banc cassé square Victor-Hugo', 'category' => 'mobilier', 'district' => 'Centre', 'status' => 'rejected', 'created_at' => '2026-11-20T14:30:00Z', 'updated_at' => '2026-11-21T09:00:00Z'],
    ];

    public function __construct(private RequestStack $requestStack) {}

    /** @return list<array<string, string>> du plus récent au plus ancien */
    public function tous(): array
    {
        $liste = [...self::DONNEES, ...$this->session()];
        usort($liste, fn($a, $b) => strcmp($b['created_at'], $a['created_at']));

        return $liste;
    }

    public function parReference(string $reference): ?array
    {
        foreach ($this->tous() as $signalement) {
            if ($signalement['reference'] === strtoupper($reference)) {
                return $signalement;
            }
        }

        return null;
    }

    public function deposer(NouveauSignalement $donnees): array
    {
        $maintenant = (new \DateTimeImmutable('now', new \DateTimeZone('UTC')))->format('Y-m-d\TH:i:s\Z');
        $signalement = [
            'reference' => sprintf('SIG-%03d', count(self::DONNEES) + count($this->session()) + 1),
            'title' => trim($donnees->title),
            'category' => $donnees->category,
            'district' => $donnees->district,
            'status' => 'submitted',
            'created_at' => $maintenant,
            'updated_at' => $maintenant,
        ];

        $session = $this->requestStack->getSession();
        $session->set(self::CLE_SESSION, [...$this->session(), $signalement]);

        return $signalement;
    }

    private function session(): array
    {
        return $this->requestStack->getSession()->get(self::CLE_SESSION, []);
    }
}
