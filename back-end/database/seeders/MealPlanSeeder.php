<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\MealPlan;


class MealPlanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        MealPlan::create([
            'title' => 'Plan perte de poids débutant',
            'goal' => 'lose_weight',
            'level' => 'beginner',
        ]);

        MealPlan::create([
            'title' => 'Plan prise de masse intermédiaire',
            'goal' => 'gain_weight',
            'level' => 'intermediate',
        ]);

        MealPlan::create([
            'title' => 'Plan maintien avancé',
            'goal' => 'maintain_weight',
            'level' => 'advanced',
        ]);
    }
}
