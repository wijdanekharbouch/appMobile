<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Exercice;

class ExerciceController extends Controller
{
    public function index()
    {
        return Exercice::all();
    }

    public function store(Request $request)
    {
        $exercise = Exercice::create($request->all());

        return response()->json($exercise);
    }

    public function show($id)
    {
        return Exercice::findOrFail($id);
    }

    public function update(Request $request,$id)
    {
        $exercise = Exercice::findOrFail($id);

        $exercise->update($request->all());

        return response()->json($exercise);
    }

    public function destroy($id)
    {
        Exercice::destroy($id);

        return response()->json([
            'message' => 'Exercise deleted'
        ]);
    }
}