<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\UserProfile;
use App\Models\RecommendedRecipe;

class RecommendedRecipeController extends Controller
{
    public function recipesByGoal($userId)
    {
        $profile = UserProfile::where(
            'user_id',
            $userId
        )->first();

        if(!$profile){
            return response()->json([
                'message'=>'Profile not found'
            ],404);
        }

        $recipes = RecommendedRecipe::where(
            'goal',
            $profile->goal
        )->get();

        return response()->json([
            'goal'=>$profile->goal,
            'recipes'=>$recipes
        ]);
    }


    public function index()
{
    return RecommendedRecipe::all();
}

public function store(Request $request)
{
    return RecommendedRecipe::create($request->all());
}

public function show($id)
{
    return RecommendedRecipe::findOrFail($id);
}

public function update(Request $request,$id)
{
    $recipe = RecommendedRecipe::findOrFail($id);

    $recipe->update($request->all());

    return $recipe;
}

public function destroy($id)
{
    RecommendedRecipe::destroy($id);

    return response()->json([
        'message' => 'deleted'
    ]);
}
}
