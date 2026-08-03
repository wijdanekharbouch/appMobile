<?php
use App\Models\User;
use Illuminate\Foundation\Auth\EmailVerificationRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserProfileController;
use App\Http\Controllers\WorkoutController;
use App\Http\Controllers\FoodController;
use App\Http\Controllers\UserMealController;
use App\Http\Controllers\RecipeController;
use App\Http\Controllers\RecipeIngredientController;
use App\Http\Controllers\RecommendedRecipeController;
use App\Http\Controllers\ExerciceController;
use App\Http\Controllers\WorkoutPlanExerciseController;
use App\Http\Controllers\MealPlanController;
use App\Http\Controllers\MealPlanFoodController;



Route::post('/register',[AuthController::class,'register']);
Route::post('/login',[AuthController::class,'login']);

Route::post('/user-profile',[UserProfileController::class,'store']);
Route::post('/profile/avatar/{id}',[UserProfileController::class,'updateAvatar']);

Route::get('/fitness-bmi/{id}',[UserProfileController::class,'CalculeBmi']);
Route::get('/profile/{id}', [UserProfileController::class, 'getProfile']);
Route::put('/profile/{id}', [UserProfileController::class,'update']);

Route::get('/fitnesss-workout/{id}',[WorkoutController::class,'workoutUser']);

Route::get('/fitness-food/{id}',[FoodController::class,'foodUser']);
Route::get('/fitness-search',[FoodController::class,'searchFood']);
Route::get('/foods',[FoodController::class,'index']);
Route::post('/foods',[FoodController::class,'store']);
Route::get('/foods/{id}',[FoodController::class,'show']);
Route::put('/foods/{id}',[FoodController::class,'update']);
Route::delete('/foods/{id}',[FoodController::class,'destroy']);


Route::post('/fitness-meal',[UserMealController::class,'addMeal']);
Route::get('/fitness-meal/{id}',[UserMealController::class,'getMeal']);
Route::put('/fitness-meal/{id}',[UserMealController::class,'updateMeal']);
Route::delete('/fitness-meal/{id}',[UserMealController::class,'deleteMeal']);

Route::post('/fitness-recipe',[RecipeController::class,'createRecipe']);
Route::get('/fitness-recipe/{userId}',[RecipeController::class,'allRecipes']);
Route::get('/fitness-recipe-detail/{recipeId}',[RecipeController::class,'detailRecipe']);
Route::put('/fitness-recipe/{recipeId}', [RecipeController::class, 'updateRecipe']);
Route::delete('/fitness-recipe/{recipeId}', [RecipeController::class, 'deleteRecipe']);
Route::post('/fitness-recipe-ingredient/{recipeId}',[RecipeIngredientController::class,'addIngredient']);
Route::post('/fitness-add-recipe-journal',[UserMealController::class,'addRecipeToJournal']);


Route::get('/fitness-recommended-recipes/{userId}',[RecommendedRecipeController::class,'recipesByGoal']);
Route::get('/recommended-recipes',[RecommendedRecipeController::class,'index']);
Route::post('/recommended-recipes',[RecommendedRecipeController::class,'store']);
Route::get('/recommended-recipes/{id}',[RecommendedRecipeController::class,'show']);
Route::put('/recommended-recipes/{id}',[RecommendedRecipeController::class,'update']);
Route::delete('/recommended-recipes/{id}',[RecommendedRecipeController::class,'destroy']);


Route::post('/workout-progress', [WorkoutController::class,'saveProgress']);
Route::get('/workout-progress/{userId}',[WorkoutController::class,'getProgress']);
Route::get('/workouts', [WorkoutController::class,'index']);
Route::post('/workouts', [WorkoutController::class,'store']);
Route::get('/workouts/{id}', [WorkoutController::class,'show']);
Route::put('/workouts/{id}', [WorkoutController::class,'update']);
Route::delete('/workouts/{id}', [WorkoutController::class,'destroy']);


Route::get('/exercises',[ExerciceController::class,'index']);
Route::post('/exercises',[ExerciceController::class,'store']);
Route::get('/exercises/{id}',[ExerciceController::class,'show']);
Route::put('/exercises/{id}',[ExerciceController::class,'update']);
Route::delete('/exercises/{id}',[ExerciceController::class,'destroy']);




Route::get('/workout-plan-exercises',[WorkoutPlanExerciseController::class,'index']);
Route::post('/workout-plan-exercises',[WorkoutPlanExerciseController::class,'store']);
Route::get('/workout-plan-exercises/{id}',[WorkoutPlanExerciseController::class,'show']);
Route::put('/workout-plan-exercises/{id}',[WorkoutPlanExerciseController::class,'update']);
Route::delete('/workout-plan-exercises/{id}',[WorkoutPlanExerciseController::class,'destroy']);


Route::get('/meal-plans', [MealPlanController::class,'index']);
Route::post('/meal-plans', [MealPlanController::class,'store']);
Route::get('/meal-plans/{id}', [MealPlanController::class,'show']);
Route::put('/meal-plans/{id}', [MealPlanController::class,'update']);
Route::delete('/meal-plans/{id}', [MealPlanController::class,'destroy']);


Route::get('/meal-plan-foods',[MealPlanFoodController::class,'index']);
Route::post('/meal-plan-foods',[MealPlanFoodController::class,'store']);
Route::get('/meal-plan-foods/{id}',[MealPlanFoodController::class,'show']);
Route::put('/meal-plan-foods/{id}',[MealPlanFoodController::class,'update']);
Route::delete('/meal-plan-foods/{id}',[MealPlanFoodController::class,'destroy']);



Route::get('/admin/users', function () {

    return User::with('userProfile')
        ->latest()
        ->get();

});

Route::get('/admin/users/{id}', function ($id) {

    return User::with('userProfile')
        ->findOrFail($id);

});


//dashboard statistique
Route::get('/admin/dashboard', function () {
    return response()->json([
        'users' => \App\Models\User::count(),
        'foods' => \App\Models\Food::count(),
        'exercises' => \App\Models\Exercice::count(),
        'workouts' => \App\Models\WorkoutPlan::count(),
        'mealPlans' => \App\Models\MealPlan::count(),
        'recommendedRecipes' => \App\Models\RecommendedRecipe::count(),
    ]);

});