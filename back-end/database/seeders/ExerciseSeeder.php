<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Exercice;

class ExerciseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Exercice::create([
            'name' => 'Push Ups',
            'description' => 'Exercice pour renforcer les pectoraux et les bras.',
            'muscle_group' => 'chest',
            'defficulty' => 'beginner',
            'type' => 'strength',
            'calories_burn' => '30',
            'duration' => '30 secondes',
            'image' => null,
        ]);

        Exercice::create([
            'name' => 'Squats',
            'description' => 'Exercice efficace pour travailler les jambes et les fessiers.',
            'muscle_group' => 'legs',
            'defficulty' => 'beginner',
            'type' => 'strength',
            'calories_burn' => '40',
            'duration' => '45 secondes',
            'image' => null,
        ]);

        Exercice::create([
            'name' => 'Plank',
            'description' => 'Exercice de gainage pour renforcer les abdominaux.',
            'muscle_group' => 'abs',
            'defficulty' => 'beginner',
            'type' => 'core',
            'calories_burn' => '20',
            'duration' => '1 minute',
            'image' => null,
        ]);

        Exercice::create([
            'name' => 'Burpees',
            'description' => 'Exercice cardio complet pour améliorer l’endurance.',
            'muscle_group' => 'full_body',
            'defficulty' => 'advanced',
            'type' => 'cardio',
            'calories_burn' => '80',
            'duration' => '1 minute',
            'image' => null,
        ]);

        Exercice::create([
            'name' => 'Lunges',
            'description' => 'Exercice pour renforcer les jambes et améliorer l’équilibre.',
            'muscle_group' => 'legs',
            'defficulty' => 'intermediate',
            'type' => 'strength',
            'calories_burn' => '35',
            'duration' => '40 secondes',
            'image' => null,
        ]);

        Exercice::create([
            'name' => 'Mountain Climbers',
            'description' => 'Exercice cardio pour travailler le corps entier.',
            'muscle_group' => 'full_body',
            'defficulty' => 'intermediate',
            'type' => 'cardio',
            'calories_burn' => '60',
            'duration' => '45 secondes',
            'image' => null,
        ]);

        Exercice::create([
            'name' => 'Jump Rope',
            'description' => 'Exercice cardio qui améliore l’endurance et brûle des calories.',
            'muscle_group' => 'full_body',
            'defficulty' => 'beginner',
            'type' => 'cardio',
            'calories_burn' => '100',
            'duration' => '5 minutes',
            'image' => null,
        ]);

        Exercice::create([
            'name' => 'Crunches',
            'description' => 'Exercice ciblant les muscles abdominaux.',
            'muscle_group' => 'abs',
            'defficulty' => 'beginner',
            'type' => 'core',
            'calories_burn' => '25',
            'duration' => '30 secondes',
            'image' => null,
        ]);

        Exercice::create([
            'name' => 'Bench Press',
            'description' => 'Exercice de musculation pour développer les pectoraux.',
            'muscle_group' => 'chest',
            'defficulty' => 'advanced',
            'type' => 'strength',
            'calories_burn' => '70',
            'duration' => '45 secondes',
            'image' => null,
        ]);

        Exercice::create([
            'name' => 'Jumping Jacks',
            'description' => 'Exercice cardio simple pour échauffer le corps.',
            'muscle_group' => 'full_body',
            'defficulty' => 'beginner',
            'type' => 'cardio',
            'calories_burn' => '50',
            'duration' => '1 minute',
            'image' => null,
        ]);

        Exercice::create([
        'name' => 'Leg Press',
        'description' => 'Renforce les quadriceps et les fessiers.',
        'muscle_group' => 'legs',
        'defficulty' => 'intermediate',
        'type' => 'strength',
        'calories_burn' => '60',
        'duration' => '45 secondes',
        'image' => null,
    ]);

    Exercice::create([
        'name' => 'Deadlift',
        'description' => 'Travaille le dos, les jambes et les fessiers.',
        'muscle_group' => 'back',
        'defficulty' => 'advanced',
        'type' => 'strength',
        'calories_burn' => '90',
        'duration' => '1 minute',
        'image' => null,
    ]);

    Exercice::create([
        'name' => 'Pull Ups',
        'description' => 'Renforce le dos et les biceps.',
        'muscle_group' => 'back',
        'defficulty' => 'advanced',
        'type' => 'strength',
        'calories_burn' => '50',
        'duration' => '30 secondes',
        'image' => null,
    ]);

    Exercice::create([
        'name' => 'Bicep Curls',
        'description' => 'Travaille les biceps.',
        'muscle_group' => 'arms',
        'defficulty' => 'beginner',
        'type' => 'strength',
        'calories_burn' => '25',
        'duration' => '40 secondes',
        'image' => null,
    ]);

    Exercice::create([
        'name' => 'Tricep Dips',
        'description' => 'Travaille les triceps.',
        'muscle_group' => 'arms',
        'defficulty' => 'beginner',
        'type' => 'strength',
        'calories_burn' => '30',
        'duration' => '40 secondes',
        'image' => null,
    ]);

    Exercice::create([
        'name' => 'Shoulder Press',
        'description' => 'Développe les épaules.',
        'muscle_group' => 'shoulders',
        'defficulty' => 'intermediate',
        'type' => 'strength',
        'calories_burn' => '45',
        'duration' => '45 secondes',
        'image' => null,
    ]);

    Exercice::create([
        'name' => 'Lateral Raises',
        'description' => 'Isole les épaules.',
        'muscle_group' => 'shoulders',
        'defficulty' => 'beginner',
        'type' => 'strength',
        'calories_burn' => '20',
        'duration' => '30 secondes',
        'image' => null,
    ]);

    Exercice::create([
        'name' => 'Russian Twists',
        'description' => 'Travaille les abdominaux obliques.',
        'muscle_group' => 'abs',
        'defficulty' => 'beginner',
        'type' => 'core',
        'calories_burn' => '35',
        'duration' => '1 minute',
        'image' => null,
    ]);

    Exercice::create([
        'name' => 'Bicycle Crunches',
        'description' => 'Exercice complet pour les abdominaux.',
        'muscle_group' => 'abs',
        'defficulty' => 'intermediate',
        'type' => 'core',
        'calories_burn' => '40',
        'duration' => '1 minute',
        'image' => null,
    ]);

    Exercice::create([
        'name' => 'High Knees',
        'description' => 'Exercice cardio intense.',
        'muscle_group' => 'full_body',
        'defficulty' => 'beginner',
        'type' => 'cardio',
        'calories_burn' => '70',
        'duration' => '1 minute',
        'image' => null,
    ]);

    Exercice::create([
        'name' => 'Box Jumps',
        'description' => 'Améliore la puissance des jambes.',
        'muscle_group' => 'legs',
        'defficulty' => 'advanced',
        'type' => 'cardio',
        'calories_burn' => '80',
        'duration' => '45 secondes',
        'image' => null,
    ]);

    Exercice::create([
        'name' => 'Running',
        'description' => 'Course à pied.',
        'muscle_group' => 'full_body',
        'defficulty' => 'beginner',
        'type' => 'cardio',
        'calories_burn' => '120',
        'duration' => '10 minutes',
        'image' => null,
    ]);

    Exercice::create([
        'name' => 'Cycling',
        'description' => 'Vélo cardio.',
        'muscle_group' => 'full_body',
        'defficulty' => 'beginner',
        'type' => 'cardio',
        'calories_burn' => '100',
        'duration' => '10 minutes',
        'image' => null,
    ]);

    Exercice::create([
        'name' => 'Seated Row',
        'description' => 'Travaille le dos.',
        'muscle_group' => 'back',
        'defficulty' => 'intermediate',
        'type' => 'strength',
        'calories_burn' => '50',
        'duration' => '45 secondes',
        'image' => null,
    ]);

    Exercice::create([
        'name' => 'Chest Fly',
        'description' => 'Isolation des pectoraux.',
        'muscle_group' => 'chest',
        'defficulty' => 'intermediate',
        'type' => 'strength',
        'calories_burn' => '40',
        'duration' => '45 secondes',
        'image' => null,
    ]);
        
    }
}
