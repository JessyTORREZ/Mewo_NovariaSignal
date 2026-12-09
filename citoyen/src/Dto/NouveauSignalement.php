<?php

namespace App\Dto;

use Symfony\Component\Validator\Constraints as Assert;


class NouveauSignalement
{
    public const CATEGORIES = [
        'Éclairage' => 'eclairage',
        'Voirie' => 'voirie',
        'Propreté' => 'proprete',
        'Mobilier urbain' => 'mobilier',
    ];

    public const QUARTIERS = [
        'Centre' => 'Centre',
        'Nord' => 'Nord',
        'Sud' => 'Sud',
    ];

    #[Assert\NotBlank(message: 'Le titre est obligatoire.', normalizer: 'trim')]
    #[Assert\Length(min: 5, max: 80, normalizer: 'trim', minMessage: 'Le titre doit contenir au moins {{ limit }} caractères.', maxMessage: 'Le titre doit contenir au plus {{ limit }} caractères.')]
    public ?string $title = null;

    #[Assert\NotBlank(message: 'Choisissez une catégorie.')]
    #[Assert\Choice(choices: self::CATEGORIES, message: 'Catégorie inconnue.')]
    public ?string $category = null;

    #[Assert\NotBlank(message: 'Choisissez un quartier.')]
    #[Assert\Choice(choices: self::QUARTIERS, message: 'Quartier inconnu.')]
    public ?string $district = null;

    #[Assert\NotBlank(message: 'La description est obligatoire.', normalizer: 'trim')]
    #[Assert\Length(min: 20, max: 1000, normalizer: 'trim', minMessage: 'La description doit contenir au moins {{ limit }} caractères.', maxMessage: 'La description doit contenir au plus {{ limit }} caractères.')]
    public ?string $description = null;

    #[Assert\NotBlank(message: 'Le formulaire a expiré, rechargez la page.')]
    public ?string $cleIdempotence = null;
}
