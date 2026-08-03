<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('user_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('username')->nullable();
            $table->enum('gender',['homme','femme']);
            $table->integer('age');
            $table->float('height');
            $table->float('weight');
            $table->float('goal_weight')->nullable();

            $table->enum('goal',[
                'lose_weight',
                'gain_weight',
                'maintain_weight'
            ]);

            $table->enum('activity_level',[
                'beginner',
                'intermediate',
                'advanced'
            ]);

            $table->integer('training_days');

            $table->enum('meal_planning',[
                'never',
                'sometimes',
                'often',
                'always'
            ])->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('user_profiles');
    }
};
