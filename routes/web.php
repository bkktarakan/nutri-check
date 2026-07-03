<?php

use App\Http\Controllers\NutriLevelController;
use Illuminate\Support\Facades\Route;

Route::get('/', [NutriLevelController::class, 'index'])->name('nutri-level.index');
Route::post('/calculate', [NutriLevelController::class, 'calculate'])->name('nutri-level.calculate');
