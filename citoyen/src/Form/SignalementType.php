<?php

namespace App\Form;

use App\Dto\NouveauSignalement;
use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\TextareaType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;

class SignalementType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('title', TextType::class, [
                'label' => 'Titre',
                'help' => '5 caractères minimum, 80 maximum.',
                'attr' => ['maxlength' => 80, 'autocomplete' => 'off'],
            ])
            ->add('category', ChoiceType::class, [
                'label' => 'Catégorie',
                'choices' => NouveauSignalement::CATEGORIES,
                'placeholder' => 'Choisir une catégorie',
            ])
            ->add('district', ChoiceType::class, [
                'label' => 'Lieu (quartier)',
                'choices' => NouveauSignalement::QUARTIERS,
                'placeholder' => 'Choisir un quartier',
            ])
            ->add('description', TextareaType::class, [
                'label' => 'Description du problème',
                'help' => '20 caractères minimum, 1000 maximum.',
                'attr' => [
                    'rows' => 6,
                    'maxlength' => 1000,
                    'data-compteur-target' => 'champ',
                    'data-action' => 'input->compteur#maj',
                ],
            ])
            ->add('cleIdempotence', HiddenType::class);
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults([
            'data_class' => NouveauSignalement::class,
            'attr' => ['novalidate' => 'novalidate'],
        ]);
    }
}
