<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\WorkoutPlanExercice;

class WorkoutPlanExerciseSeeder extends Seeder
{
    public function run(): void
    {

    $plans = [

    // Lose Weight Beginner 2 Days
    4 => [
        1 => [10,2,5,6,3],
        2 => [4,7,30,29,28]
    ],

    // Lose Weight Beginner 3 Days
    5 => [
        1 => [10,2,5,30,6,3],
        2 => [1,9,35,25,26],
        3 => [4,7,31,32,29,28]
    ],

    // Lose Weight Beginner 4 Days
    6 => [
        1 => [10,2,5],
        2 => [1,9,35],
        3 => [4,7,31],
        4 => [29,28,6]
    ],

    //Plan 7 : Lose Intermediate 2 Days
    7 => [
    1 => [10,30,6,4,31,3],
    2 => [2,5,32,29,28,7]

],

//Lose Intermediate 3 Days
8 => [
    1 => [10,2,5,6],
    2 => [30,4,31,7],
    3 => [32,29,28,3]
],

//Lose Intermediate 4 Days
9 => [
    1 => [10,2,6],
    2 => [5,30,31],
    3 => [4,7,32],
    4 => [29,28,3]
],

//Lose advanced 2 Days
10 => [
    1 => [4,30,31,32,6,7],
    2 => [10,2,5,29,28,3]
],

//Lose advanced 3 Days
11 => [
    1 => [4,30,31,6],
    2 => [32,7,10,2],
    3 => [5,29,28,3]
],

//Lose Intermediate 4 Days
12 => [
    1 => [4,30,31],
    2 => [32,7,10],
    3 => [2,5,6],
    4 => [29,28,3]
],

// Gain Weight Beginner 2 Days
13 => [
    1 => [9,35,25,26,24],
    2 => [21,2,5,22,3]
],

// Gain Weight Beginner 3 Days
14 => [
    1 => [9,35,25,24],
    2 => [21,2,5,22],
    3 => [26,27,23,3]
],

// Gain Weight Beginner 4 Days
15 => [
    1 => [9,35,24],
    2 => [21,2,22],
    3 => [26,27,25],
    4 => [23,5,3]
],

// Gain Weight Intermediate 2 Days
16 => [
    1 => [9,35,23,24,25,26],
    2 => [22,21,2,5,27,3]
],

// Gain Weight Intermediate 3 Days
17 => [
    1 => [9,35,24,25],
    2 => [22,21,2,5],
    3 => [23,26,27,3]
],

// Gain Weight Intermediate 4 Days
18 => [
    1 => [9,35,24],
    2 => [22,21,2],
    3 => [23,26,27],
    4 => [25,5,3]
],

// Gain Weight Advanced 2 Days
19 => [
    1 => [22,21,9,35,23,24],
    2 => [26,27,25,2,5,3]
],

// Gain Weight Advanced 3 Days
20 => [
    1 => [22,21,2,5],
    2 => [9,35,23,24],
    3 => [26,27,25,3]
],

// Gain Weight Advanced 4 Days
21 => [
    1 => [22,21,2],
    2 => [9,35,24],
    3 => [23,26,27],
    4 => [25,5,3]
],

// Maintain Weight Beginner 2 Days
22 => [
    1 => [10,2,5,1,3],
    2 => [7,32,28,29,3]
],

// Maintain Weight Beginner 3 Days
23 => [
    1 => [10,2,5,3],
    2 => [1,7,28,3],
    3 => [32,29,10,3]
],

// Maintain Weight Beginner 4 Days
24 => [
    1 => [10,2,3],
    2 => [5,1,3],
    3 => [7,28,3],
    4 => [32,29,3]
],

// Maintain Weight Intermediate 2 Days
25 => [
    1 => [10,2,5,1,7,3],
    2 => [32,33,28,29,3]
],

// Maintain Weight Intermediate 3 Days
26 => [
    1 => [10,2,5,3],
    2 => [1,7,33,3],
    3 => [32,28,29,3]
],

// Maintain Weight Intermediate 4 Days
27 => [
    1 => [10,2,3],
    2 => [5,1,3],
    3 => [7,33,3],
    4 => [32,28,29]
],

// Maintain Weight Advanced 2 Days
28 => [
    1 => [10,2,5,1,7,32],
    2 => [33,28,29,10,3]
],

// Maintain Weight Advanced 3 Days
29 => [
    1 => [10,2,5,1],
    2 => [7,32,33,3],
    3 => [28,29,10,3]
],

// Maintain Weight Advanced 4 Days
30 => [
    1 => [10,2,5],
    2 => [1,7,3],
    3 => [32,33,3],
    4 => [28,29,10]
],

];

$exerciseData = [

    1  => ['sets'=>3,'reps'=>12,'rest'=>45], // Push Ups
    2  => ['sets'=>3,'reps'=>15,'rest'=>45], // Squats
    3  => ['sets'=>3,'reps'=>60,'rest'=>30], // Plank
    4  => ['sets'=>3,'reps'=>15,'rest'=>45], // Burpees
    7  => ['sets'=>3,'reps'=>60,'rest'=>30], // Jump Rope
    32 => ['sets'=>1,'reps'=>10,'rest'=>0],  // Running
    30 => ['sets'=>4,'reps'=>30,'rest'=>30], // High Knees
    31 => ['sets'=>4,'reps'=>12,'rest'=>45], // Box Jumps
    29 => ['sets'=>4,'reps'=>20,'rest'=>30], // Bicycle Crunches
    28 => ['sets'=>4,'reps'=>20,'rest'=>30], // Russian Twists
    5  => ['sets'=>4,'reps'=>12,'rest'=>45], // Lunges
    6  => ['sets'=>4,'reps'=>20,'rest'=>30], // Mountain Climbers
    10 => ['sets'=>4,'reps'=>30,'rest'=>30], // Jumping Jacks
    33 => ['sets'=>1,'reps'=>15,'rest'=>0], // Cycling

];

foreach($plans as $planId => $days){

    foreach($days as $dayNumber => $exercises){

        foreach($exercises as $order => $exerciseId){

        $data = $exerciseData[$exerciseId] ?? [
                'sets' => 3,
                'reps' => 12,
                'rest' => 45
            ];
            WorkoutPlanExercice::create([
                'workout_plan_id' => $planId,
                'exercice_id' => $exerciseId,
                'day_number' => $dayNumber,
                'exercise_order' => $order + 1,
                'sets' => $data['sets'],
                'reps' => $data['reps'],
                'rest_time' => $data['rest'],
            ]);

        }

    }

}
        /*
        ====================================
        PLAN ID 5
        Lose Weight Beginner 3 Days
        ====================================
        */

        // JOUR 1

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 10, // Jumping Jacks
        //     'day_number' => 1,
        //     'exercise_order' => 1,
        //     'sets' => 3,
        //     'reps' => 30,
        //     'rest_time' => 30,
        // ]);

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 2, // Squats
        //     'day_number' => 1,
        //     'exercise_order' => 2,
        //     'sets' => 3,
        //     'reps' => 15,
        //     'rest_time' => 45,
        // ]);

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 5, // Lunges
        //     'day_number' => 1,
        //     'exercise_order' => 3,
        //     'sets' => 3,
        //     'reps' => 12,
        //     'rest_time' => 45,
        // ]);

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 30, // High Knees
        //     'day_number' => 1,
        //     'exercise_order' => 4,
        //     'sets' => 3,
        //     'reps' => 30,
        //     'rest_time' => 30,
        // ]);

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 6, // Mountain Climbers
        //     'day_number' => 1,
        //     'exercise_order' => 5,
        //     'sets' => 3,
        //     'reps' => 20,
        //     'rest_time' => 30,
        // ]);

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 3, // Plank
        //     'day_number' => 1,
        //     'exercise_order' => 6,
        //     'sets' => 3,
        //     'reps' => 60,
        //     'rest_time' => 30,
        // ]);

        // // JOUR 2

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 1, // Push Ups
        //     'day_number' => 2,
        //     'exercise_order' => 1,
        //     'sets' => 3,
        //     'reps' => 12,
        //     'rest_time' => 45,
        // ]);

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 9, // Bench Press
        //     'day_number' => 2,
        //     'exercise_order' => 2,
        //     'sets' => 3,
        //     'reps' => 10,
        //     'rest_time' => 60,
        // ]);

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 35, // Chest Fly
        //     'day_number' => 2,
        //     'exercise_order' => 3,
        //     'sets' => 3,
        //     'reps' => 12,
        //     'rest_time' => 45,
        // ]);

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 25, // Tricep Dips
        //     'day_number' => 2,
        //     'exercise_order' => 4,
        //     'sets' => 3,
        //     'reps' => 12,
        //     'rest_time' => 45,
        // ]);

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 26, // Shoulder Press
        //     'day_number' => 2,
        //     'exercise_order' => 5,
        //     'sets' => 3,
        //     'reps' => 12,
        //     'rest_time' => 45,
        // ]);

        // // JOUR 3

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 4, // Burpees
        //     'day_number' => 3,
        //     'exercise_order' => 1,
        //     'sets' => 3,
        //     'reps' => 15,
        //     'rest_time' => 45,
        // ]);

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 7, // Jump Rope
        //     'day_number' => 3,
        //     'exercise_order' => 2,
        //     'sets' => 3,
        //     'reps' => 60,
        //     'rest_time' => 30,
        // ]);

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 31, // Box Jumps
        //     'day_number' => 3,
        //     'exercise_order' => 3,
        //     'sets' => 3,
        //     'reps' => 12,
        //     'rest_time' => 45,
        // ]);

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 32, // Running
        //     'day_number' => 3,
        //     'exercise_order' => 4,
        //     'sets' => 1,
        //     'reps' => 10,
        //     'rest_time' => 0,
        // ]);

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 29, // Bicycle Crunches
        //     'day_number' => 3,
        //     'exercise_order' => 5,
        //     'sets' => 3,
        //     'reps' => 20,
        //     'rest_time' => 30,
        // ]);

        // WorkoutPlanExercice::create([
        //     'workout_plan_id' => 5,
        //     'exercice_id' => 28, // Russian Twists
        //     'day_number' => 3,
        //     'exercise_order' => 6,
        //     'sets' => 3,
        //     'reps' => 20,
        //     'rest_time' => 30,
        // ]);


    }
}
