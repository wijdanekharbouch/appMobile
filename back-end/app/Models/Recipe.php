<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Recipe extends Model
{
    protected $fillable=[
        'user_id',
        'nom',
        'image',
        'description',
        'calories',
        'protein',
        'carbs',
        'fats',
    ];

    public function user(){
        return $this->belongsTo(User::class);
    }

    public function ingredients(){
        return $this->hasMany(RecipeIngredient::class);
    }
}
