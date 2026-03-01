import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { fetchWorkouts, type Workout } from '../../services/workoutsApi'
import { WorkoutCard } from '../../components/training/WorkoutCard'

export function StudentDashboardPage() {
  const { user, logout } = useAuth()
  const [workouts, setWorkouts] = useState<Workout[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchWorkouts()
        setWorkouts(data)
      } catch {
        setWorkouts([])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-brand-light-alt bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/assets/logo-assessoria-profitness.png"
              alt="Academia Pró Fitness"
              className="h-10 w-auto"
            />
            <h1 className="text-xl font-bold text-brand-secondary">Assessoria Pró Fitness</h1>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              to="/aluno/avaliacoes"
              className="text-sm text-slate-500 hover:text-brand-primary"
            >
              Avaliações
            </Link>
            <span className="text-sm text-slate-600">{user?.name}</span>
            <button
              type="button"
              onClick={logout}
              className="text-sm text-slate-500 hover:text-slate-700"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="mb-6 text-lg font-semibold text-slate-900">Seus próximos treinos</h2>

        {loading ? (
          <p className="text-slate-500">Carregando treinos...</p>
        ) : workouts.length === 0 ? (
          <p className="text-slate-500">Nenhum treino disponível no momento.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {workouts.map((workout) => (
              <WorkoutCard key={workout.id} workout={workout} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
