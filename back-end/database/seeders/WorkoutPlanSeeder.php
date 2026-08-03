<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\WorkoutPlan;

class WorkoutPlanSeeder extends Seeder
{
    public function run(): void
    {
        $goals = [
            'lose_weight',
            'gain_weight',
            'maintain_weight'
        ];

        $levels = [
            'beginner',
            'intermediate',
            'advanced'
        ];

        $days = [2,3,4];

        foreach($goals as $goal){

            foreach($levels as $level){

                foreach($days as $day){

                    WorkoutPlan::create([
                        'title' => ucfirst($goal).' '.ucfirst($level).' '.$day.' Days',
                        'goal' => $goal,
                        'level' => $level,
                        'training_days' => $day,
                        'description' => 'Programme '.$goal.' niveau '.$level.' avec '.$day.' jours d\'entraînement.',
                        'image' => null
                    ]);

                }

            }

        }
    }
}