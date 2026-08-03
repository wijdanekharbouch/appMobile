<?php

namespace App\Http\Controllers;
use App\Models\UserProfile;
use App\Models\userMeal;
use App\Models\Food;

use Illuminate\Http\Request;

class UserProfileController extends Controller
{
    public function store(Request $request){
        $profile=UserProfile::create([
            'user_id'=>$request->user_id,
            'username'=>$request->username,
            'gender'=>$request->gender,
            'age'=>$request->age,
            'height'=>$request->height,
            'weight'=>$request->weight,
            'goal_weight'=>$request->goal_weight,
            'goal'=>$request->goal,
            'activity_level'=>$request->activity_level,
            'training_days'=>$request->training_days,
            'meal_planning'=>$request->meal_planning,
        ]);
        return response()->json([
            'message'=>'profile user created successfuly',
            'profile'=>$profile
            ]);
    }


    public function CalculeBmi($id){
        $profile = UserProfile::where('user_id',$id)->first();

        $genderUser = $profile->gender;
        $ageUser = $profile->age;
        $heightUserM = $profile->height /100;
        $heightUserC = $profile->height;
        $weightUser = $profile->weight;
        $activityUser = $profile->activity_level;
        $goalUser = $profile->goal;
        $nameProfile = $profile->username;
        $avatarProfile = $profile->avatar;

        $bmi = $weightUser / ($heightUserM * $heightUserM);

        if($bmi < 18.5){
        $categorie = 'vous etes dans la catégori de désépuissement poids';

        }elseif($bmi < 25){
            $categorie = 'vous etes dans la catégorie poids saint';

        }elseif($bmi < 30){
            $categorie = 'vous etes dans la catégorie surpoids';

        }else{
            $categorie = 'vous etes dans la catégorie obésité';
        }


        if($genderUser == 'homme'){
             $bmr = ($weightUser * 10) + ($heightUserC * 6.25) - ($ageUser * 5) + 5 ;
         }else{
             $bmr = ($weightUser * 10) + ($heightUserC * 6.25) - ($ageUser * 5) - 161 ;
         }


         if($activityUser == 'beginner'){
            $tdee = $bmr * 1.2 ;
         }elseif($activityUser == 'intermediate'){
            $tdee = $bmr * 1.55;
         }else{
            $tdee = $bmr * 1.725;
         }

         if($goalUser == 'lose_weight'){
            $goal = $tdee - 300;
         }elseif($goalUser == 'gain_weight'){
            $goal = $tdee + 300 ;
         }else{
            $goal = $tdee ;
         }


         $proteine = ($goal * 0.30) / 4;
         $lipide = ($goal * 0.30) / 9;
         $glucide = ($goal * 0.40) / 4;

        
        
        
        
    
        

        return response()->json([
            'BMI'=>round($bmi,1),
            'categorie'=>$categorie,
            'bmr'=>round($bmr,1),
            'tdee'=>round($tdee,1),
            'goal'=>round($goal,1),
            'proteine'=>round($proteine,1),
            'lipide'=>round($lipide,1),
            'glucide'=>round($glucide,1),
            'username'=>$nameProfile,
            'avatar'=>$avatarProfile,
        ]);

      }  
      
      
        
       
      public function getProfile($id){
        $profile = UserProfile::with('user')
                        ->where('user_id', $id)
                        ->first();

        if (!$profile) {
            return response()->json([
                'message' => 'Profil introuvable'
            ], 404);
        }

        return response()->json([
            'id' => $profile->user->id,
            'email' => $profile->user->email,
            'username' => $profile->username,
            'avatar' => $profile->avatar,
            'gender' => $profile->gender,
            'age' => $profile->age,
            'height' => $profile->height,
            'weight' => $profile->weight,
            'goal_weight' => $profile->goal_weight,
            'goal' => $profile->goal,
            'activity_level' => $profile->activity_level,
            'training_days' => $profile->training_days,
            'meal_planning' => $profile->meal_planning,
        ]);
    }
        

    public function updateAvatar(Request $request, $id){
        $profile = UserProfile::where('user_id',$id)->first();

        if(!$profile){
            return response()->json([
                'message'=>'Profile not found'
            ],404);
        }

        if($request->hasFile('avatar')){

            $image = $request->file('avatar');

            $imageName = time().'_'.$image->getClientOriginalName();

            $image->move(public_path('avatars'),$imageName);

            $profile->avatar = $imageName;
            $profile->save();

            return response()->json([
                'message'=>'Avatar updated',
                'avatar'=>$imageName
            ]);
        }

        return response()->json([
            'message'=>'No image uploaded'
        ],400);
    }


    public function update(Request $request, $id){
    $profile = UserProfile::where('user_id', $id)->first();

    if(!$profile){
        return response()->json([
            'message' => 'Profile not found'
        ],404);
    }

    $profile->update([
        'username' => $request->username ?? $profile->username,
        'gender' => $request->gender ?? $profile->gender,
        'age' => $request->age ?? $profile->age,
        'height' => $request->height ?? $profile->height,
        'weight' => $request->weight ?? $profile->weight,
        'goal_weight' => $request->goal_weight ?? $profile->goal_weight,
        'goal' => $request->goal ?? $profile->goal,
        'activity_level' => $request->activity_level ?? $profile->activity_level,
        'training_days' => $request->training_days ?? $profile->training_days,
        'meal_planning' => $request->meal_planning ?? $profile->meal_planning,
    ]);

    return response()->json([
        'message' => 'Profile updated successfully',
        'profile' => $profile
    ]);
}
    
}
