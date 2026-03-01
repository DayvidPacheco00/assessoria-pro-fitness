import api from './api'

export type Workout = {
  id: number
  title: string
  scheduled_date: string | null
  exercises_count: number
  status?: 'draft' | 'active' | 'finished'
  student_name?: string
}

export async function fetchWorkouts(studentId?: number): Promise<Workout[]> {
  const params = studentId ? { student_id: studentId } : {}
  const { data } = await api.get<Workout[]>('/workouts', { params })
  return data
}
