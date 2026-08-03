<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WorkoutPlanExercice extends Model
{
    protected $table='workout_plan_exercises';

    protected $fillable=[
        'exercice_id',
        'workout_plan_id',
        'day_number',
        'sets',
        'reps',
        'rest_time',
        'exercise_order'
    ];

    public function exercice(){
        return $this->belongsTo(Exercice::class);
    }

    public function workoutPlan(){
        return $this->belongsTo(WorkoutPlan::class);
    }
}
