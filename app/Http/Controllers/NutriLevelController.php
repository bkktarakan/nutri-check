<?php

namespace App\Http\Controllers;

use App\Http\Requests\NutriLevelRequest;
use App\Services\NutriLevelCalculator;

class NutriLevelController extends Controller
{
    public function index()
    {
        return view('nutri-level.index');
    }

    public function calculate(NutriLevelRequest $request, NutriLevelCalculator $calculator)
    {
        $result = $calculator->calculate($request->validated());

        return response()->json($result);
    }
}
