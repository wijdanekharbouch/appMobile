<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RecommendedRecipe extends Model
{
    protected $fillable = [
        'name',
        'description',
        'goal',
        'meal_type',
        'calories',
        'protein',
        'carbs',
        'fats',
        'image'
    ];
}
