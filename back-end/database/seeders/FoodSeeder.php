<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Food;

class FoodSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Food::truncate();

        Food::create([
            'name' => 'Poulet grillé',
            'calories' => 250,
            'protein' => 35,
            'carbs' => 0,
            'fats' => 8,
            'image' => null,
            'portion' => '100 g',
        ]);

        Food::create([
            'name' => 'Riz complet',
            'calories' => 180,
            'protein' => 4,
            'carbs' => 38,
            'fats' => 1,
            'image' => null,
            'portion' => '100 g cuit',
        ]);

        Food::create([
            'name' => 'Oeufs',
            'calories' => 70,
            'protein' => 6,
            'carbs' => 0.5,
            'fats' => 5,
            'image' => null,
            'portion' => '1 oeuf',
        ]);

        Food::create([
            'name' => 'Banane',
            'calories' => 90,
            'protein' => 1,
            'carbs' => 23,
            'fats' => 0,
            'image' => null,
            'portion' => '1 banane (120g)',
        ]);

        Food::create([
            'name' => 'Avoine',
            'calories' => 170,
            'protein' => 6,
            'carbs' => 29,
            'fats' => 3,
            'image' => null,
            'portion' => '50 g',
        ]);

        Food::create([
            'name' => 'Saumon',
            'calories' => 280,
            'protein' => 30,
            'carbs' => 0,
            'fats' => 15,
            'image' => null,
            'portion' => '100 g',
        ]);

        Food::create([
            'name' => 'Patate douce',
            'calories' => 120,
            'protein' => 2,
            'carbs' => 28,
            'fats' => 0,
            'image' => null,
            'portion' => '100 g',
        ]);

        Food::create([
            'name' => 'Yaourt grec',
            'calories' => 100,
            'protein' => 10,
            'carbs' => 4,
            'fats' => 5,
            'image' => null,
            'portion' => '1 pot (150g)',
        ]);

        Food::create([
            'name' => 'Amandes',
            'calories' => 170,
            'protein' => 6,
            'carbs' => 5,
            'fats' => 15,
            'image' => null,
            'portion' => '30 g',
        ]);

        Food::create([
            'name' => 'Brocoli',
            'calories' => 55,
            'protein' => 4,
            'carbs' => 10,
            'fats' => 0,
            'image' => null,
            'portion' => '100 g',
        ]);
    }
}
