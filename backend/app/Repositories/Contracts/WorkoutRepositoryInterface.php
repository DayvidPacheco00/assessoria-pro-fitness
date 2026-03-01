<?php

namespace App\Repositories\Contracts;

use App\Models\Workout;
use Illuminate\Support\Collection;

interface WorkoutRepositoryInterface
{
    public function listForStudent(int $studentId): Collection;

    public function listForCoach(int $coachId): Collection;

    public function findById(int $id): ?Workout;

    public function create(array $data): Workout;

    public function update(int $id, array $data): Workout;

    public function delete(int $id): bool;
}
