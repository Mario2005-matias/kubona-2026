<?php

use App\Http\Controllers\PagesController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'home', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::get('/saloes', [PagesController::class, 'saloes'])->name('saloes');
Route::get('/saloes/{id}', [PagesController::class, 'show'])->name('saloes.show');
Route::get('/booking/{id}', [PagesController::class, 'booking'])->name('booking');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
