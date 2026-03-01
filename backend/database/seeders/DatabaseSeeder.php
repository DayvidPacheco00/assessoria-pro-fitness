<?php

namespace Database\Seeders;

use App\Models\Exercise;
use App\Models\User;
use App\Models\Workout;
use App\Models\WorkoutPlan;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $coach = User::create([
            'name' => 'Treinador Jones',
            'email' => 'coach@profitness.com',
            'password' => Hash::make('password'),
            'role' => 'coach',
        ]);

        $student = User::create([
            'name' => 'Aluno Teste',
            'email' => 'aluno@teste.com',
            'password' => Hash::make('password'),
            'role' => 'student',
        ]);

        $plan = WorkoutPlan::create([
            'user_id' => $student->id,
            'coach_id' => $coach->id,
            'title' => 'Plano Março 2025',
            'start_date' => now(),
            'status' => 'active',
        ]);

        $exercises = [
            ['name' => 'Agachamento Livre', 'muscle_group' => 'Quadríceps'],
            ['name' => 'Supino Reto', 'muscle_group' => 'Peitoral'],
            ['name' => 'Remada Curvada', 'muscle_group' => 'Costas'],
        ];

        foreach ($exercises as $ex) {
            Exercise::create($ex);
        }

        $workout = Workout::create([
            'workout_plan_id' => $plan->id,
            'title' => 'Treino A - Pernas e Peito',
            'scheduled_date' => now()->addDay(),
        ]);

        $workout->exercises()->attach(1, ['order' => 1, 'sets' => 4, 'reps' => 12, 'target_load_kg' => 60]);
        $workout->exercises()->attach(2, ['order' => 2, 'sets' => 3, 'reps' => 10, 'target_load_kg' => 40]);
        $workout->exercises()->attach(3, ['order' => 3, 'sets' => 3, 'reps' => 12, 'target_load_kg' => 30]);
    }
}
