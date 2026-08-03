<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserMeal extends Model
{
    protected $table = 'user_meals';
    protected $fillable = [
        'user_id',
        'food_id',
        'meal_type',
        'quantity',
        'date',
        'recipe_id'
    ];

    public function users(){
        return $this->belongsTo(User::class);
    }
    public function food(){
        return $this->belongsTo(Food::class);
    }
    public function recipe(){
    return $this->belongsTo(Recipe::class);
    }
}
