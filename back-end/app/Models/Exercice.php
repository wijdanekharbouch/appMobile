<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Exercice extends Model
{
    protected $fillable=[
        'name',
        'description',
        'muscle_group',
        'defficulty',
        'type',
        'calories_burn',
        'duration',
        'image'
    ];

    public function workoutPlan(){
        return $this->belongsToMany(WorkoutPlan::class,
        'workout_plan_exercises','exercice_id','workout_plan_id')->withPivot('day_number','sets','reps','rest_time');
    }

    public function workoutPlanExercice(){
        return $this->hasMany(WorkoutPlanExercice::class);
    }
}
