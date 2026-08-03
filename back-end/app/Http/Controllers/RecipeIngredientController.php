<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Recipe;
use App\Models\RecipeIngredient;

class RecipeIngredientController extends Controller
{
    public function addIngredient(Request $request , $recipeId){
        $ingredient = RecipeIngredient::create([
            'recipe_id'=> $recipeId,
            'food_id' => $request->food_id,
            'quantity' => $request->quantity
        ]);
        
        $recipeController = new RecipeController();
        $recipeController->updateRecipeTotals($recipeId);
        return response()->json($ingredient);
        
    }

    
}
