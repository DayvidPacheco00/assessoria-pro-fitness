import type { Workout } from '../../services/workoutsApi'

type Props = {
  workout: Workout
  onClick?: () => void
}

const statusColors: Record<string, string> = {
  draft: 'bg-brand-light-alt text-brand-grey',
  active: 'bg-red-50 text-brand-primary',
  finished: 'bg-brand-light text-brand-grey-mid',
}

export function WorkoutCard({ workout, onClick }: Props) {
  const statusClass =
    workout.status && statusColors[workout.status]
      ? statusColors[workout.status]
      : 'bg-gray-100 text-gray-700'

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-slate-900">{workout.title}</h3>
        {workout.status && (
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass}`}
          >
            {workout.status === 'active'
              ? 'Ativo'
              : workout.status === 'finished'
                ? 'Concluído'
                : 'Rascunho'}
          </span>
        )}
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-xs text-slate-500">
        <span>
          {workout.scheduled_date
            ? new Date(workout.scheduled_date).toLocaleDateString('pt-BR')
            : 'Sem data agendada'}
        </span>
        <span>{workout.exercises_count} exercícios</span>
        {workout.student_name && (
          <span className="w-full text-brand-secondary">{workout.student_name}</span>
        )}
      </div>
    </button>
  )
}
