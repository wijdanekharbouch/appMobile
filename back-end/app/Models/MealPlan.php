<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MealPlan extends Model
{
    protected $fillable = [
        'title',
        'goal',
        'level',
    ];

    public function foods(){
        return $this->belongsToMany(
            Food::class,
            'meal_plan_foods'
        )->withPivot('quantity', 'meal_time');
    }

    public function mealPlanFoods(){
        return $this->hasMany(MealPlanFood::class);
    }
}