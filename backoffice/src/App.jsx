import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Foods from "./pages/foods/Foods";
import AddFood from "./pages/foods/AddFood";
import EditFood from "./pages/foods/EditFood";
import Workouts from "./pages/workouts/Workouts";
import AddWorkout from "./pages/workouts/AddWorkout";
import EditWorkout from "./pages/workouts/EditWorkout";
import Exercises from "./pages/exercises/Exercises";
import AddExercise from "./pages/exercises/AddExercise";
import EditExercise from "./pages/exercises/EditExercise";
import WorkoutPlanExercises from "./pages/workout-plan-exercises/WorkoutPlanExercises";
import AddWorkoutPlanExercise from "./pages/workout-plan-exercises/AddWorkoutPlanExercise";
import EditWorkoutPlanExercise from "./pages/workout-plan-exercises/EditWorkoutPlanExercise";
import MealPlans from "./pages/mealplans/MealPlans";
import AddMealPlan from "./pages/mealplans/AddMealPlan";
import EditMealPlan from "./pages/mealplans/EditMealPlan";
import MealPlanFoods from "./pages/meal-plan-foods/MealPlanFoods";
import AddMealPlanFood from "./pages/meal-plan-foods/AddMealPlanFood";
import EditMealPlanFood from "./pages/meal-plan-foods/EditMealPlanFood";

import RecommendedRecipes from "./pages/recommended-recipes/RecommendedRecipes";
import AddRecommendedRecipe from "./pages/recommended-recipes/AddRecommendedRecipe";
import EditRecommendedRecipe from "./pages/recommended-recipes/EditRecommendedRecipe";

import Users from "./pages/users/Users";
import UserDetail from "./pages/users/UserDetail";

export default function App(){
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard/>}/>
        <Route path="/foods" element={<Foods />} />
        <Route
          path="/foods/create"
          element={<AddFood />}
        />
        <Route
          path="/foods/edit/:id"
          element={<EditFood />}
        />

        <Route path="/workouts" element={<Workouts />} />
        <Route path="/workouts/add" element={<AddWorkout />} />
        <Route path="/workouts/edit/:id" element={<EditWorkout />} />

        <Route path="/exercises" element={<Exercises />} />
        <Route path="/exercises/add" element={<AddExercise />} />
        <Route path="/exercises/edit/:id" element={<EditExercise />} />

        <Route path="/workout-plan-exercises" element={<WorkoutPlanExercises />}/>
        <Route path="/workout-plan-exercises/add" element={<AddWorkoutPlanExercise />}/>
        <Route path="/workout-plan-exercises/edit/:id" element={<EditWorkoutPlanExercise />}/>

        <Route path="/meal-plans" element={<MealPlans />}/>
        <Route path="/meal-plans/add" element={<AddMealPlan />}/>
        <Route path="/meal-plans/edit/:id" element={<EditMealPlan />}/>

        <Route path="/meal-plan-foods" element={<MealPlanFoods />}/>
        <Route path="/meal-plan-foods/add" element={<AddMealPlanFood />}/>
        <Route path="/meal-plan-foods/edit/:id" element={<EditMealPlan />}/>

        <Route path="/recommended-recipes" element={<RecommendedRecipes />}/>
        <Route path="/recommended-recipes/add" element={<AddRecommendedRecipe />}/>
        <Route path="/recommended-recipes/edit/:id" element={<EditRecommendedRecipe />}/>

        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<UserDetail />} />

      </Routes>
    </BrowserRouter>

  );
  
}
