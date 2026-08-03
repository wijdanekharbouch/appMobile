<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Food;
use App\Models\MealPlan;
use App\Models\MealPlanFood;
use App\Models\UserProfile;


class FoodController extends Controller
{
    public function foodUser($id){
        $profile = UserProfile::where('user_id',$id)->first();

        if(!$profile){
            return response()->json([
                'message'=>'profile not found'
            ]);
        }
        $foods = MealPlan::with('foods')
         ->where('goal',$profile->goal)
         ->where('level',$profile->activity_level)
         ->first();

         return response()->json([
            'profile'=>$profile,
            'foods'=>$foods,
         ]);


    }

    public function searchFood(Request $request){
        $aliments = Food::where('name','like','%'.$request->search.'%')->get();
        return response()->json($aliments);
    }


    public function index()
{
    return response()->json(
        Food::orderBy('id','desc')->get()
    );
}

public function store(Request $request)
{
    $food = Food::create([
        'name' => $request->name,
        'calories' => $request->calories,
        'protein' => $request->protein,
        'carbs' => $request->carbs,
        'fats' => $request->fats,
        'portion' => $request->portion,
        'unit' => $request->unit,
        'reference_portion' => $request->reference_portion,
        'image' => $request->image
    ]);

    return response()->json($food);
}


public function show($id)
{
    return Food::findOrFail($id);
}


public function update(Request $request,$id)
{
    $food = Food::findOrFail($id);

    $food->update($request->all());

    return response()->json([
        'message'=>'Food updated',
        'food'=>$food
    ]);
}


public function destroy($id)
{
    $food = Food::findOrFail($id);

    $food->delete();

    return response()->json([
        'message'=>'Food deleted'
    ]);
}
}
