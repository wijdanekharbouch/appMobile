<?php

namespace App\Http\Controllers;

use App\Models\MealPlanFood;
use Illuminate\Http\Request;

class MealPlanFoodController extends Controller
{
    public function index()
    {
        return MealPlanFood::with([
            'mealPlan',
            'food'
        ])->get();
    }

    public function store(Request $request)
    {
        $mealPlanFood = MealPlanFood::create([
            'meal_plan_id' => $request->meal_plan_id,
            'food_id' => $request->food_id,
            'quantity' => $request->quantity,
            'meal_time' => $request->meal_time,
        ]);

        return response()->json($mealPlanFood);
    }

    public function show($id)
    {
        return MealPlanFood::findOrFail($id);
    }

    public function update(Request $request,$id)
    {
        $mealPlanFood = MealPlanFood::findOrFail($id);

        $mealPlanFood->update([
            'meal_plan_id' => $request->meal_plan_id,
            'food_id' => $request->food_id,
            'quantity' => $request->quantity,
            'meal_time' => $request->meal_time,
        ]);

        return response()->json($mealPlanFood);
    }

    public function destroy($id)
    {
        MealPlanFood::destroy($id);

        return response()->json([
            'message' => 'Deleted successfully'
        ]);
    }
}