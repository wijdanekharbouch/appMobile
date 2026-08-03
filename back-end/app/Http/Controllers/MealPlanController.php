<?php

namespace App\Http\Controllers;

use App\Models\MealPlan;
use Illuminate\Http\Request;

class MealPlanController extends Controller
{
    public function index()
    {
        return MealPlan::all();
    }

    public function store(Request $request)
    {
        $mealPlan = MealPlan::create([
            'title' => $request->title,
            'goal' => $request->goal,
            'level' => $request->level,
        ]);

        return response()->json($mealPlan);
    }

    public function show($id)
    {
        return MealPlan::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $mealPlan = MealPlan::findOrFail($id);

        $mealPlan->update([
            'title' => $request->title,
            'goal' => $request->goal,
            'level' => $request->level,
        ]);

        return response()->json($mealPlan);
    }

    public function destroy($id)
    {
        MealPlan::destroy($id);

        return response()->json([
            'message' => 'Deleted successfully'
        ]);
    }
}