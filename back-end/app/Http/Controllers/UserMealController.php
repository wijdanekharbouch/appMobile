<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\UserMeal;
use App\Models\UserProfile;
use App\Models\Food;
use Carbon\Carbon;


class UserMealController extends Controller
{
    public function addMeal(Request $request){
        $food = Food::where('name',$request->food_name)->first();

        if(!$food){
            return response()->json([
                'message' => 'food not found'
        ]);
        }

        $meal = UserMeal::create([
            'user_id' => $request->user_id,
            'food_id' => $food->id,
            'meal_type' => $request->meal_type,
            'quantity' => $request->quantity,
            'date' => $request->date,
        ]);
        return response()->json([
            'message'=>'ingrédients ajouté avec succes',
            'meal'=>$meal,
            'food'=>$food,
        ]);
    }


    public function getMeal($id ,Request $request ){
        $date = $request->date;

        // $meals = UserMeal::with('food')->where('user_id',$id)
        // ->whereDate('date',$date)
        // ->get();
        $meals = UserMeal::with(['food','recipe'])
        ->where('user_id',$id)
        ->whereDate('date',$date)
        ->get();

        $totalCalories = 0;
        // foreach($meals as $meal){
        //     $food = $meal->food;
        //     $calories = $food->calories * $meal->quantity;
        //     $totalCalories += $calories;
        // }

        foreach($meals as $meal){

            if($meal->food){

                $ratio = $meal->quantity / $meal->food->reference_portion;

                $calories = $meal->food->calories * $ratio;
            }
            elseif($meal->recipe){
                $calories = $meal->recipe->calories;
            }
            else{
                $calories = 0;
            }

            $totalCalories += $calories;
        }

        $breakfast = 0;
        $lunch = 0;
        $diner = 0;
        $snuck= 0;
        foreach($meals as $meal){
            if($meal->food){

                $ratio = $meal->quantity / $meal->food->reference_portion;

                $calories = $meal->food->calories * $ratio;
            }
            elseif($meal->recipe){
                $calories = $meal->recipe->calories;
            }
            else{
                $calories = 0;
            }

            switch($meal->meal_type){

                case 'petit déjeuner':
                    $breakfast += $calories;
                    break;

                case 'déjeuner':
                    $lunch += $calories;
                    break;

                case 'dîner':
                    $diner += $calories;
                    break;

                case 'Snack':
                    $snuck += $calories;
                    break;
            }
        }

        return response()->json([
            'meals'=>$meals,
            'consumed' => round($totalCalories),

            'repas_totals' => [
                'petit_dejeuner' => round($breakfast),
                'dejeuner' => round($lunch),
                'diner' => round($diner),
                'snack' => round($snuck),
            ]


        ]);
    }

    public function updateMeal($id , Request $request){
        $meal = UserMeal::findOrFail($id);
        $meal->update([
            'quantity'=>$request->quantity,
            ]);
        return response()->json($meal);
    }

    public function deleteMeal($id){
        $meal = UserMeal::findOrFail($id);
        $meal->delete();
        return response()->json($meal);
    }




    public function addRecipeToJournal(Request $request){
        $meal = UserMeal::create([
            'user_id' => $request->user_id,
            'food_id' => null,
            'recipe_id' => $request->recipe_id,
            'meal_type' => $request->meal_type,
            'quantity' => 1,
            'date' => now()->toDateString(),
        ]);

        return response()->json([
            'message' => 'Recette ajoutée au journal',
            'meal' => $meal
        ]);
    }
    

}
