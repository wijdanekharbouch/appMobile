<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\RecommendedRecipe;


class RecommendedRecipeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        RecommendedRecipe::truncate();

        $recipes = [

        /*
        =================================
        LOSE WEIGHT
        =================================
        */

        [
            'name'=>'Chicken Salad',
            'description'=>'Fresh chicken salad with vegetables, rich in protein and low in calories. Perfect for weight loss.',
            'goal'=>'lose_weight',
            'meal_type'=>'lunch',
            'calories'=>350,
            'protein'=>35,
            'carbs'=>20,
            'fats'=>10,
            'image'=>'chiken-salade.png',
        ],

        [
            'name'=>'Vegetable Omelette',
            'description'=>'Healthy omelette made with eggs and fresh vegetables. High protein breakfast.',
            'goal'=>'lose_weight',
            'meal_type'=>'breakfast',
            'calories'=>280,
            'protein'=>25,
            'carbs'=>10,
            'fats'=>12,
            'image'=>'vegetable-omelette.png',
        ],

        [
            'name'=>'Greek Yogurt Bowl',
            'description'=>'Greek yogurt topped with fruits and healthy toppings. Light and nutritious.',
            'goal'=>'lose_weight',
            'meal_type'=>'breakfast',
            'calories'=>250,
            'protein'=>20,
            'carbs'=>25,
            'fats'=>5,
            'image'=>'Greek-Yogurt-Bowl.png',
        ],

        [
            'name'=>'Tuna Salad',
            'description'=>'Light tuna salad with fresh vegetables and lemon dressing. Excellent source of lean protein.',
            'goal'=>'lose_weight',
            'meal_type'=>'dinner',
            'calories'=>320,
            'protein'=>30,
            'carbs'=>12,
            'fats'=>9,
            'image'=>'Tuna-Salad.png',
        ],

        [
            'name'=>'Grilled Salmon & Vegetables',
            'description'=>'Grilled salmon served with steamed vegetables. Rich in protein and healthy omega-3 fats.',
            'goal'=>'lose_weight',
            'meal_type'=>'dinner',
            'calories'=>450,
            'protein'=>40,
            'carbs'=>15,
            'fats'=>18,
            'image'=>'Grilled-Salmon-Vegetables.png',
        ],

        [
            'name'=>'Broccoli Chicken Bowl',
            'description'=>'Chicken breast with broccoli and healthy seasonings. Balanced meal for weight management.',
            'goal'=>'lose_weight',
            'meal_type'=>'lunch',
            'calories'=>380,
            'protein'=>38,
            'carbs'=>18,
            'fats'=>11,
            'image'=>'Broccoli-Chicken-Bowl.png',
        ],

        [
            'name'=>'Egg White Wrap',
            'description'=>'Wrap filled with egg whites and vegetables. Low calorie and high protein breakfast.',
            'goal'=>'lose_weight',
            'meal_type'=>'breakfast',
            'calories'=>270,
            'protein'=>24,
            'carbs'=>20,
            'fats'=>6,
            'image'=>'Egg-White-Wrap.png',
        ],

        [
            'name'=>'Shrimp Rice Bowl',
            'description'=>'Shrimp served with rice and vegetables. Lean protein source with moderate carbohydrates.',
            'goal'=>'lose_weight',
            'meal_type'=>'lunch',
            'calories'=>400,
            'protein'=>35,
            'carbs'=>30,
            'fats'=>8,
            'image'=>'Shrimp-Rice-Bowl.png',
        ],

        [
            'name'=>'Avocado Chicken Toast',
            'description'=>'Whole grain toast topped with avocado and grilled chicken. Nutritious and satisfying meal.',
            'goal'=>'lose_weight',
            'meal_type'=>'breakfast',
            'calories'=>330,
            'protein'=>25,
            'carbs'=>22,
            'fats'=>12,
            'image'=>'Avocado-Chicken-Toast.png',
        ],

        [
            'name'=>'Turkey Vegetable Soup',
            'description'=>'Light soup with turkey and mixed vegetables. Warm, filling and low in calories.',
            'goal'=>'lose_weight',
            'meal_type'=>'dinner',
            'calories'=>290,
            'protein'=>28,
            'carbs'=>15,
            'fats'=>7,
            'image'=>'Turkey-Vegetable-Soup.png',
        ],

        /*
        =================================
        GAIN WEIGHT
        =================================
        */

        [
            'name'=>'Chicken Rice Bowl',
            'description'=> 'Large serving of chicken and rice designed to provide calories and protein for muscle growth.',
            'goal'=>'gain_weight',
            'meal_type'=>'lunch',
            'calories'=>750,
            'protein'=>45,
            'carbs'=>85,
            'fats'=>18,
            'image'=>'Chicken-Rice-Bowl.jpg',
        ],

        [
            'name'=>'Peanut Butter Oatmeal',
            'description'=> 'Oatmeal mixed with peanut butter and fruits. High calorie breakfast for healthy weight gain.',
            'goal'=>'gain_weight',
            'meal_type'=>'breakfast',
            'calories'=>650,
            'protein'=>25,
            'carbs'=>70,
            'fats'=>25,
            'image'=>'Peanut-Butter-Oatmeal.png',
        ],

        [
            'name'=>'Beef Pasta',
            'description'=> 'Protein-rich beef served with pasta and sauce. Excellent meal for building muscle mass.',
            'goal'=>'gain_weight',
            'meal_type'=>'dinner',
            'calories'=>850,
            'protein'=>50,
            'carbs'=>95,
            'fats'=>22,
            'image'=>'Beef-Pasta.png',
        ],

        [
            'name'=>'Mass Gainer Shake',
            'description'=> 'High calorie shake containing milk, oats, banana and protein powder.',
            'goal'=>'gain_weight',
            'meal_type'=>'snack',
            'calories'=>700,
            'protein'=>35,
            'carbs'=>90,
            'fats'=>18,
            'image'=>'Mass-Gainer-Shake.png',
        ],

        [
            'name'=>'Salmon Rice Plate',
            'description'=> 'Salmon with rice and vegetables providing healthy fats and quality protein.',
            'goal'=>'gain_weight',
            'meal_type'=>'lunch',
            'calories'=>800,
            'protein'=>45,
            'carbs'=>75,
            'fats'=>28,
            'image'=>'Salmon-Rice-Plate.png',
        ],

        [
            'name'=>'Chicken Alfredo Pasta',
            'description'=> 'Creamy chicken pasta dish packed with calories and protein for bulking.',
            'goal'=>'gain_weight',
            'meal_type'=>'dinner',
            'calories'=>900,
            'protein'=>55,
            'carbs'=>100,
            'fats'=>25,
            'image'=>'Chicken-Alfredo-Pasta.png',
        ],

        [
            'name'=>'Banana Protein Smoothie',
            'description'=> 'Smoothie made with banana, milk and protein. Great post-workout snack.',
            'goal'=>'gain_weight',
            'meal_type'=>'snack',
            'calories'=>600,
            'protein'=>30,
            'carbs'=>70,
            'fats'=>15,
            'image'=>'Banana-Protein-Smoothie.png',
        ],

        [
            'name'=>'Eggs and Toast Deluxe',
            'description'=>'Eggs served with toast and healthy toppings. Balanced meal for weight gain.',
            'goal'=>'gain_weight',
            'meal_type'=>'breakfast',
            'calories'=>700,
            'protein'=>35,
            'carbs'=>60,
            'fats'=>25,
            'image'=>'Eggs-and-Toast-Deluxe.png',
        ],

        [
            'name'=>'Steak and Potatoes',
            'description'=> 'Steak with potatoes providing large amounts of protein, carbohydrates and energy.',
            'goal'=>'gain_weight',
            'meal_type'=>'dinner',
            'calories'=>950,
            'protein'=>60,
            'carbs'=>80,
            'fats'=>30,
            'image'=>'Steak-and-Potatoes.png',
        ],

        [
            'name'=>'Oatmeal Nuts Bowl',
            'description' => 'Oatmeal combined with nuts and dried fruits for extra calories and nutrients.',
            'goal'=>'gain_weight',
            'meal_type'=>'breakfast',
            'calories'=>680,
            'protein'=>22,
            'carbs'=>75,
            'fats'=>24,
            'image'=>'Oatmeal-Nuts-Bowl.png',
        ],

        /*
        =================================
        MAINTAIN WEIGHT
        =================================
        */
        [
            'name'=>'Fish Rice',
            'description'=> 'Balanced meal of fish and rice providing quality protein and carbohydrates.',
            'goal'=>'maintain_weight',
            'meal_type'=>'lunch',
            'calories'=>520,
            'protein'=>35,
            'carbs'=>45,
            'fats'=>12,
            'image'=>'Fish-Rice.png',
        ],

        [
            'name'=>'Tuna Salad',
            'description'=> 'Nutritious tuna salad ideal for maintaining a healthy weight and balanced diet.',
            'goal'=>'maintain_weight',
            'meal_type'=>'dinner',
            'calories'=>420,
            'protein'=>30,
            'carbs'=>20,
            'fats'=>10,
            'image'=>'Tuna Salad.png',
        ],

        [
            'name'=>'Oatmeal Banana',
            'description'=> 'Oatmeal with banana offering fiber, energy and long-lasting satiety.',
            'goal'=>'maintain_weight',
            'meal_type'=>'breakfast',
            'calories'=>450,
            'protein'=>18,
            'carbs'=>50,
            'fats'=>10,
            'image'=>'Oatmeal-Banana.png',
        ],

        [
            'name'=>'Chicken Wrap',
            'description'=> 'Whole wheat wrap filled with chicken and vegetables. Perfect balanced lunch.',
            'goal'=>'maintain_weight',
            'meal_type'=>'lunch',
            'calories'=>500,
            'protein'=>32,
            'carbs'=>45,
            'fats'=>12,
            'image'=>'ChickenWrap.png',
        ],

        [
            'name'=>'Greek Yogurt Fruit Bowl',
            'description'=> 'Greek yogurt with fresh fruits providing protein, vitamins and minerals.',
            'goal'=>'maintain_weight',
            'meal_type'=>'breakfast',
            'calories'=>380,
            'protein'=>20,
            'carbs'=>35,
            'fats'=>8,
            'image'=>'Greek-Yogurt-Fruit Bowl.png',
        ],

        [
            'name'=>'Turkey Sandwich',
            'description'=> 'Whole grain sandwich with turkey and vegetables. Great balanced meal.',
            'goal'=>'maintain_weight',
            'meal_type'=>'lunch',
            'calories'=>470,
            'protein'=>30,
            'carbs'=>42,
            'fats'=>11,
            'image'=>'Turkey-Sandwich.png',
        ],

        [
            'name'=>'Rice and Eggs',
            'description'=> 'Simple combination of rice and eggs providing complete nutrition.',
            'goal'=>'maintain_weight',
            'meal_type'=>'dinner',
            'calories'=>500,
            'protein'=>28,
            'carbs'=>50,
            'fats'=>12,
            'image'=>'Rice-and-Eggs.png',
        ],

        [
            'name'=>'Salmon Sweet Potato',
            'description'=> 'Salmon paired with sweet potato for healthy fats and complex carbohydrates.',
            'goal'=>'maintain_weight',
            'meal_type'=>'dinner',
            'calories'=>550,
            'protein'=>35,
            'carbs'=>40,
            'fats'=>15,
            'image'=>'Salmon-Sweet-Potato.png',
        ],

        [
            'name'=>'Chicken Couscous',
            'description'=> 'Chicken served with couscous and vegetables. Traditional balanced meal.',
            'goal'=>'maintain_weight',
            'meal_type'=>'lunch',
            'calories'=>530,
            'protein'=>34,
            'carbs'=>48,
            'fats'=>12,
            'image'=>'Chicken-Couscous.png',
        ],

        [
            'name'=>'Avocado Egg Toast',
            'description'=> 'Whole grain toast topped with avocado and eggs. Rich in nutrients and healthy fats.',
            'goal'=>'maintain_weight',
            'meal_type'=>'breakfast',
            'calories'=>430,
            'protein'=>18,
            'carbs'=>30,
            'fats'=>15,
            'image'=>'Avocado-Egg-Toast.png',
        ],

        ];

        foreach($recipes as $recipe){
            RecommendedRecipe::create($recipe);
        }
    }
}
