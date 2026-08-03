<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MealPlanFood extends Model
{
    protected $table = 'meal_plan_foods';
    protected $fillable = [
        'meal_plan_id',
        'food_id',
        'quantity',
        'meal_time',
    ];

    public function food(){
        return $this->belongsTo(Food::class);
    }

    public function mealPlan(){
        return $this->belongsTo(MealPlan::class);
    }
}