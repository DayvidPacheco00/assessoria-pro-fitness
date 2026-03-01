<?php

namespace App\Providers;

use App\Repositories\Contracts\WorkoutRepositoryInterface;
use App\Repositories\Eloquent\WorkoutRepository;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->bind(WorkoutRepositoryInterface::class, WorkoutRepository::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
