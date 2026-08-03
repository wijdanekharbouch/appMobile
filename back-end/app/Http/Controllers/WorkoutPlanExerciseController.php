<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\WorkoutPlanExercice;

class WorkoutPlanExerciseController extends Controller
{
    public function index()
    {
        return WorkoutPlanExercice::with(
            'exercice',
            'workoutPlan'
        )->get();
    }

    public function store(Request $request)
    {
        $item = WorkoutPlanExercice::create(
            $request->all()
        );

        return response()->json($item);
    }

    public function show($id)
    {
        return WorkoutPlanExercice::findOrFail($id);
    }

    public function update(Request $request,$id)
    {
        $item = WorkoutPlanExercice::findOrFail($id);

        $item->update($request->all());

        return response()->json($item);
    }

    public function destroy($id)
    {
        WorkoutPlanExercice::destroy($id);

        return response()->json([
            'message'=>'deleted'
        ]);
    }
}