<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Food extends Model
{
    protected $table = 'foods';
    protected $fillable =[
        'name',
        'calories',
        'protein',
        'carbs',
        'fats',
        'image',
        'portion',
        'unit',
        'reference_portion'
    ];

    public function mealPlans(){
        return $this->belongsToMany(
            MealPlan::class,
            'meal_plan_foods'
        )->withPivot('quantity', 'meal_time');
    }

    public function mealPlanFoods(){
        return $this->hasMany(MealPlanFood::class);
    }

    public function userMeals(){
    return $this->hasMany(UserMeal::class);
}
}
