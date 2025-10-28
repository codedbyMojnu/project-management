<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\ProjectController; 
use App\Http\Controllers\TaskController;


Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});


Route::middleware('auth')->group(function () {
    Route::get('/projects', [ProjectController::class, 'index'])->name('projects.index');
    Route::post('/projects', [ProjectController::class, 'store'])->name('projects.store');
});

Route::middleware('auth')->group(function () {
    // ...existing routes...
    Route::get('/project/{project}', [ProjectController::class, 'show'])->name('projects.show');
    Route::post('/project/{project}/tasks', [TaskController::class, 'store'])->name('tasks.store');
});

require __DIR__.'/settings.php';
