<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WorkoutPlan extends Model
{
    protected $fillable=[
        'title',
        'goal',
        'level',
        'training_days',
        'description',
        'image'
    ];

    public function exercice(){
        return $this->belongsToMany(Exercice::class,
        'workout_plan_exercises','exercice_id','workout_plan_id')->withPivot('day_number','sets','reps','rest_time');
    }

    public function workoutPlanExercice(){
        return $this->hasMany(WorkoutPlanExercice::class);
    }
}
