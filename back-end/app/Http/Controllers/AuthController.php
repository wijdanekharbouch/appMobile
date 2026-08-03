<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Auth\Events\Registered;


class AuthController extends Controller
{

    public function register(Request $_request){
        $exists = User::where('email', $_request->email)->first();
        if($exists){
            return response()->json([
                'message' => 'Email already exists'
            ], 409);
        }

        $_request->validate([
        'name' => 'required|string',
        'email' => 'required|email|unique:users,email',
        'password' => 'required|min:6'
        ]);

        $user = User::create([
            'name'=>$_request->name,
            'email'=>$_request->email,
            'password'=>Hash::make($_request->password),
        ]);

        //juste jusqu'a fini les fonctionnalite et je régler le problémé
         $user->sendEmailVerificationNotification();

        // event(new Registered($user));
        // return response()->json($user);
        return response()->json(['message' => 'Registered successfully, check your email']);
    }
    

     public function login(Request $request){

    //   $request->validate([
    //     'email' => 'required|email',
    //     'password' => 'required'
    // ]);

    // $user = User::where('email',$request->email)->first();

    // if(!$user || !Hash::check($request->password,$user->password)){
    //     return response()->json([
    //         'message' => 'les donnée sont incorrect'
    //     ],401);
    // }

    // $hasProfile = $user->userProfile()->exists();

    // return response()->json([
    //     'user' => $user,
    //     'hasProfile' => $hasProfile
    // ]);





        //$user = User::where('email',$request->email)->first();
        // if(!$user || !Hash::check($request->password,$user->password)){
        //     return response()->json(['message'=>'les donnée sont incorrect'],401);
        // }


        //anrje3 lik mli n9ad le projet
        // if(!$user->email_verified_at){
        // return response()->json(['message'=>'Verify your email first'],403);
        // }
        //return response()->json($user);




        $request->validate([
        'email' => 'required|email',
        'password' => 'required'
    ]);

    $user = User::where('email',$request->email)->first();

    if(!$user || !Hash::check($request->password,$user->password)){
        return response()->json([
            'message' => 'Email ou mot de passe incorrect'
        ],401);
    }

    // Vérification email
    if(!$user->hasVerifiedEmail()){
        return response()->json([
            'message' => 'Veuillez vérifier votre email avant de vous connecter'
        ],403);
    }

    $hasProfile = $user->userProfile()->exists();

    return response()->json([
        'user' => $user,
        'hasProfile' => $hasProfile
    ]);
    }
}
