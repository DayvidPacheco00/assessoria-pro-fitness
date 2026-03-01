<?php

namespace App\Repositories\Eloquent;

use App\Models\Workout;
use App\Repositories\Contracts\WorkoutRepositoryInterface;
use Illuminate\Support\Collection;

class WorkoutRepository implements WorkoutRepositoryInterface
{
    public function listForStudent(int $studentId): Collection
    {
        return Workout::query()
            ->whereHas('workoutPlan', fn ($q) => $q->where('user_id', $studentId))
            ->withCount('exercises')
            ->with('workoutPlan:id,status')
            ->orderBy('scheduled_date')
            ->get()
            ->map(fn (Workout $w) => [
                'id' => $w->id,
                'title' => $w->title,
                'scheduled_date' => $w->scheduled_date?->format('Y-m-d'),
                'exercises_count' => $w->exercises_count,
                'status' => $w->workoutPlan?->status ?? 'active',
            ]);
    }

    public function listForCoach(int $coachId): Collection
    {
        return Workout::query()
            ->whereHas('workoutPlan', fn ($q) => $q->where('coach_id', $coachId))
            ->withCount('exercises')
            ->with('workoutPlan:id,status,user_id', 'workoutPlan.user:id,name')
            ->orderBy('scheduled_date')
            ->get()
            ->map(fn (Workout $w) => [
                'id' => $w->id,
                'title' => $w->title,
                'scheduled_date' => $w->scheduled_date?->format('Y-m-d'),
                'exercises_count' => $w->exercises_count,
                'status' => $w->workoutPlan?->status ?? 'active',
                'student_name' => $w->workoutPlan?->user?->name ?? '-',
            ]);
    }

    public function findById(int $id): ?Workout
    {
        return Workout::with('exercises')->find($id);
    }

    public function create(array $data): Workout
    {
        return Workout::create($data);
    }

    public function update(int $id, array $data): Workout
    {
        $workout = Workout::findOrFail($id);
        $workout->update($data);
        return $workout->fresh();
    }

    public function delete(int $id): bool
    {
        return Workout::destroy($id) > 0;
    }
}
