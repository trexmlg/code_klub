<?php

use App\Http\Controllers\ClubController;
use App\Http\Controllers\ClubManagementController;
use App\Http\Controllers\EventRegistrationController;
use Illuminate\Support\Facades\Route;

Route::get('/', [ClubController::class, 'index'])->name('home');
Route::post('/join', [ClubController::class, 'join'])->middleware('throttle:10,1')->name('club.join');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::post('/events/{event}/register', [EventRegistrationController::class, 'store'])
        ->middleware('throttle:10,1')->name('events.register');

    Route::middleware('can:manage-club')->prefix('manage')->name('manage.')->group(function () {
        Route::get('/', [ClubManagementController::class, 'index'])->name('index');
        Route::post('/plans', [ClubManagementController::class, 'storePlan'])->name('plans.store');
        Route::patch('/plans/{plan}', [ClubManagementController::class, 'updatePlan'])->name('plans.update');
        Route::post('/events', [ClubManagementController::class, 'storeEvent'])->name('events.store');
        Route::post('/subscriptions', [ClubManagementController::class, 'storeSubscription'])->name('subscriptions.store');
        Route::patch('/subscriptions/{subscription}', [ClubManagementController::class, 'updateSubscription'])->name('subscriptions.update');
        Route::post('/payments', [ClubManagementController::class, 'storePayment'])->name('payments.store');
        Route::patch('/payments/{payment}', [ClubManagementController::class, 'updatePayment'])->name('payments.update');
    });
});

require __DIR__.'/settings.php';
