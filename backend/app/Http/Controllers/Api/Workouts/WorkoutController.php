<?php

namespace App\Http\Controllers\Api\Workouts;

use App\Http\Controllers\Controller;
use App\Services\Workout\WorkoutService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class WorkoutController extends Controller
{
    public function __construct(
        protected WorkoutService $workoutService
    ) {
    }

    public function index(Request $request): JsonResponse
    {
        $user = $request->user();
        $studentId = (int) $request->query('student_id', 0);

        $workouts = ($user->role === 'coach' && $studentId === 0)
            ? $this->workoutService->listWorkoutsForCoach($user->id)
            : $this->workoutService->listWorkoutsForStudent($studentId ?: $user->id);

        return response()->json($workouts, Response::HTTP_OK);
    }

    public function show(int $id): JsonResponse
    {
        $workout = $this->workoutService->getWorkoutById($id);

        if (! $workout) {
            return response()->json(['message' => 'Treino não encontrado'], Response::HTTP_NOT_FOUND);
        }

        return response()->json([
            'id' => $workout->id,
            'title' => $workout->title,
            'scheduled_date' => $workout->scheduled_date?->format('Y-m-d'),
            'notes' => $workout->notes,
            'exercises_count' => $workout->exercises->count(),
            'exercises' => $workout->exercises->map(fn ($e) => [
                'id' => $e->id,
                'name' => $e->name,
                'sets' => $e->pivot->sets,
                'reps' => $e->pivot->reps,
                'target_load_kg' => $e->pivot->target_load_kg,
            ]),
        ], Response::HTTP_OK);
    }
}
