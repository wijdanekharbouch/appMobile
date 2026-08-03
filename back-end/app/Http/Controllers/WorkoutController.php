<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Exercice;
use App\Models\WorkoutPlanExercice;
use App\Models\WorkoutPlan;
use App\Models\UserProfile;
use App\Models\WorkoutProgress;


class WorkoutController extends Controller
{
    public function workoutUser($id){
        $profile = UserProfile::where('user_id', $id)->first();

        if (!$profile) {
            return response()->json([
                'message' => 'profile not found'
            ]);
        }

        $workout = WorkoutPlan::where('goal', $profile->goal)
            ->where('level', $profile->activity_level)
            ->where('training_days', $profile->training_days)
            ->first();

        if (!$workout) {
            return response()->json([
                'message' => 'workout not found'
            ]);
        }

        $days = WorkoutPlanExercice::with('exercice')
            ->where('workout_plan_id', $workout->id)
            ->orderBy('day_number')
            ->orderBy('exercise_order')
            ->get()
            ->groupBy('day_number');

        return response()->json([
            'profile' => $profile,
            'workout' => $workout,
            'days' => $days
        ]);
    }



    public function saveProgress(Request $request){
        WorkoutProgress::updateOrCreate(
            [
                'user_id' => $request->user_id,
                'exercise_id' => $request->exercise_id
            ],
            [
                'completed' => true,
                'completed_at' => now()
            ]
        );

        return response()->json([
            'message' => 'Exercice terminé'
        ]);
    }

    public function getProgress($userId){
        return WorkoutProgress::where(
            'user_id',
            $userId
        )->pluck('exercise_id');
    }
    

    public function index()
{
    return WorkoutPlan::all();
}

public function store(Request $request)
{
    $workout = WorkoutPlan::create([
        'title' => $request->title,
        'goal' => $request->goal,
        'level' => $request->level,
        'training_days' => $request->training_days,
        'description' => $request->description,
        'image' => $request->image,
    ]);

    return response()->json($workout);
}

public function show($id)
{
    return WorkoutPlan::findOrFail($id);
}

public function update(Request $request, $id)
{
    $workout = WorkoutPlan::findOrFail($id);

    $workout->update([
        'title' => $request->title,
        'goal' => $request->goal,
        'level' => $request->level,
        'training_days' => $request->training_days,
        'description' => $request->description,
        'image' => $request->image,
    ]);

    return response()->json($workout);
}

public function destroy($id)
{
    WorkoutPlan::destroy($id);

    return response()->json([
        'message' => 'Workout deleted'
    ]);
}
}
