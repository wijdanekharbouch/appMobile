<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WorkoutProgress extends Model
{
    protected $fillable = [
        'user_id',
        'exercise_id',
        'completed',
        'completed_at'
    ];
}
