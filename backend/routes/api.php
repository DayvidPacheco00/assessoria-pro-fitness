<?php

use App\Http\Controllers\Api\Assessments\PhysicalAssessmentController;
use App\Http\Controllers\Api\Auth\AuthController;
use App\Http\Controllers\Api\Workouts\WorkoutController;
use Illuminate\Support\Facades\Route;

Route::post('/auth/login', [AuthController::class, 'login']);
Route::post('/auth/register', [AuthController::class, 'register']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::apiResource('workouts', WorkoutController::class)->only(['index', 'show']);
    Route::get('/assessments', [PhysicalAssessmentController::class, 'index']);
    Route::post('/assessments', [PhysicalAssessmentController::class, 'store']);
    Route::post('/assessments/{id}/photos', [PhysicalAssessmentController::class, 'uploadPhoto']);
});
