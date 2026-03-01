<?php

namespace App\Services\Workout;

use App\Repositories\Contracts\WorkoutRepositoryInterface;
use Illuminate\Support\Collection;

class WorkoutService
{
    public function __construct(
        protected WorkoutRepositoryInterface $workoutRepository
    ) {
    }

    public function listWorkoutsForStudent(int $studentId): Collection
    {
        return $this->workoutRepository->listForStudent($studentId);
    }

    public function listWorkoutsForCoach(int $coachId): Collection
    {
        return $this->workoutRepository->listForCoach($coachId);
    }

    public function getWorkoutById(int $id): ?\App\Models\Workout
    {
        return $this->workoutRepository->findById($id);
    }

    public function createWorkout(int $coachId, array $data): \App\Models\Workout
    {
        return $this->workoutRepository->create($data);
    }

    public function updateWorkout(int $id, array $data): \App\Models\Workout
    {
        return $this->workoutRepository->update($id, $data);
    }

    public function deleteWorkout(int $id): bool
    {
        return $this->workoutRepository->delete($id);
    }
}
