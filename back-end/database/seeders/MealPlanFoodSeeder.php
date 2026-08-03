<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\MealPlanFood;


class MealPlanFoodSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
         // Plan 1 : perte de poids

        MealPlanFood::create([
            'meal_plan_id' => 1,
            'food_id' => 1,
            'quantity' => '150g',
            'meal_time' => 'Déjeuner',
        ]);

        MealPlanFood::create([
            'meal_plan_id' => 1,
            'food_id' => 10,
            'quantity' => '100g',
            'meal_time' => 'Déjeuner',
        ]);

        MealPlanFood::create([
            'meal_plan_id' => 1,
            'food_id' => 4,
            'quantity' => '1 pièce',
            'meal_time' => 'Snack',
        ]);


        // Plan 2 : prise de masse

        MealPlanFood::create([
            'meal_plan_id' => 2,
            'food_id' => 1,
            'quantity' => '250g',
            'meal_time' => 'Déjeuner',
        ]);

        MealPlanFood::create([
            'meal_plan_id' => 2,
            'food_id' => 2,
            'quantity' => '200g',
            'meal_time' => 'Déjeuner',
        ]);

        MealPlanFood::create([
            'meal_plan_id' => 2,
            'food_id' => 9,
            'quantity' => '50g',
            'meal_time' => 'Snack',
        ]);


        // Plan 3 : maintien

        MealPlanFood::create([
            'meal_plan_id' => 3,
            'food_id' => 6,
            'quantity' => '180g',
            'meal_time' => 'Dîner',
        ]);

        MealPlanFood::create([
            'meal_plan_id' => 3,
            'food_id' => 7,
            'quantity' => '150g',
            'meal_time' => 'Déjeuner',
        ]);

        MealPlanFood::create([
            'meal_plan_id' => 3,
            'food_id' => 8,
            'quantity' => '1 pot',
            'meal_time' => 'Petit déjeuner',
        ]);
    }
}
