<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserProfile extends Model
{
    protected $fillable=[
        'user_id',
        'username',
        'gender',
        'age',
        'height',
        'weight',
        'goal_weight',
        'goal',
        'activity_level',
        'training_days',
        'meal_planning',
        'avatar',
    ];

    public function user(){
        return $this->belongsTo(User::class);
    }
}
