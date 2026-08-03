<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Recipe;
use App\Models\RecipeIngredient;


class RecipeController extends Controller
{
    public function createRecipe(Request $request){
        $recipe = Recipe::create([
            'user_id' => $request->user_id,
            'nom' => $request->nom,
            'description' => $request->description,
            'image' => $request->image,
        ]);
        return response()->json($recipe);
    }

    public function allRecipes($userId){
        $recipes = Recipe::where('user_id',$userId)->get();
        return response()->json($recipes);
    }

    // public function detailRecipe($recipeId){
    //     $detail = RecipeIngredient::where('recipe_id',$recipeId)->get();
    //     return response()->json($detail);
    // } 

        public function detailRecipe($recipeId){
        $recipe = Recipe::with('ingredients.food')->findOrFail($recipeId);

        $totalCalories = 0;
        $totalProtein = 0;
        $totalCarbs = 0;
        $totalFats = 0;

         foreach ($recipe->ingredients as $ingredient) {
            $food = $ingredient->food;
            $ratio = $ingredient->quantity / $food->reference_portion;
            $totalCalories += $food->calories * $ratio;
            $totalProtein += $food->protein * $ratio;
            $totalCarbs += $food->carbs * $ratio;
            $totalFats += $food->fats * $ratio;
        }

        $recipe->total_calories = round($totalCalories, 2);
        $recipe->total_protein = round($totalProtein, 2);
        $recipe->total_carbs = round($totalCarbs, 2);
        $recipe->total_fats = round($totalFats, 2);

        return response()->json($recipe);
    }


   public function updateRecipe(Request $request, $recipeId){
        $recipe = Recipe::findOrFail($recipeId);
        $recipe->update([
            'nom' => $request->nom,
            'description' => $request->description,
        ]);
        return response()->json([
            'message' => 'Recette modifiée avec succès',
            'recipe' => $recipe
        ]);
}



public function updateRecipeTotals($recipeId)
{
    $recipe = Recipe::with('ingredients.food')->findOrFail($recipeId);

    $totalCalories = 0;
    $totalProtein = 0;
    $totalCarbs = 0;
    $totalFats = 0;

    foreach ($recipe->ingredients as $ingredient) {

        $food = $ingredient->food;

        if($food->reference_portion > 0){
            $ratio = $ingredient->quantity / $food->reference_portion;
        } else {
            $ratio = 1;
        }

        $totalCalories += $food->calories * $ratio;
        $totalProtein += $food->protein * $ratio;
        $totalCarbs += $food->carbs * $ratio;
        $totalFats += $food->fats * $ratio;
    }

    $recipe->update([
        'calories' => round($totalCalories),
        'protein' => round($totalProtein),
        'carbs' => round($totalCarbs),
        'fats' => round($totalFats),
    ]);
}




public function deleteRecipe($recipeId){
    $recipe = Recipe::findOrFail($recipeId);
    RecipeIngredient::where('recipe_id', $recipeId)->delete();
    $recipe->delete();
    return response()->json([
        'message' => 'Recette supprimée avec succès'
    ]);
}

}
