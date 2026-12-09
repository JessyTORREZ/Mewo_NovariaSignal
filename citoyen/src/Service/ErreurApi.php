<?php

namespace App\Service;

// Erreur lisible renvoyée par ApiSignalements : code HTTP + erreurs par champ (422)
class ErreurApi extends \RuntimeException
{
    public function __construct(
        string $message,
        public readonly int $statut,
        public readonly array $champs = [],
    ) {
        parent::__construct($message);
    }
}
